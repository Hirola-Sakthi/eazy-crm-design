const Blog = require('../models/blog.model');
const Admin = require('../models/admin.model');
const Category = require('../models/category.model');
const BlogView = require('../models/blogView.model');
const slug = require('slugify');

// Create new blog
exports.createBlog = async (req, res) => {
    try {
        const {
            title,
            slug: providedSlug,
            excerpt,
            content,
            featuredImage,
            category,
            tags,
            status,
            metaTitle,
            metaDescription,
            metaKeywords,
            authorName
        } = req.body;

        // Get author details from authenticated user
        const author = req.admin;
        if (!author) {
            return res.status(404).json({ message: 'Author not found' });
        }

        // Generate slug using slug package
        const generatedSlug = providedSlug || slug(title, { lower: true, strict: true });

        // Check if slug already exists
        const existingBlog = await Blog.findOne({ slug: generatedSlug });
        if (existingBlog) {
            return res.status(400).json({ message: 'Slug already exists' });
        }

        // Validate and get category details if provided
        let categoryId = null;
        let categoryName = 'Uncategorized';

        if (category) {
            const categoryDoc = await Category.findById(category);
            if (categoryDoc) {
                categoryId = categoryDoc._id;
                categoryName = categoryDoc.name;
                // Increment blog count
                categoryDoc.blogCount += 1;
                await categoryDoc.save();
            }
        }

        const blog = new Blog({
            title,
            slug: generatedSlug,
            excerpt,
            content,
            featuredImage,
            author: author._id,
            authorName: authorName || author.username,
            category: categoryId,
            categoryName,
            tags: tags || [],
            status: status || 'draft',
            metaTitle: metaTitle || title,
            metaDescription: metaDescription || excerpt,
            metaKeywords: metaKeywords || []
        });

        await blog.save();

        res.status(201).json({
            success: true,
            message: 'Blog created successfully',
            blog
        });
    } catch (error) {
        console.error('Error creating blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating blog',
            error: error.message
        });
    }
};

// Get all blogs with pagination and filters
exports.getAllBlogs = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 10,
            status,
            category,
            author,
            search,
            sortBy = 'createdAt',
            order = 'desc'
        } = req.query;

        const query = {};

        // Apply filters
        if (status) query.status = status;
        if (category) query.category = category;
        if (author) query.author = author;
        if (search) {
            query.$text = { $search: search };
        }

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const blogs = await Blog.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .populate('author', 'username email')
            .populate('category', 'name slug')
            .lean();

        const total = await Blog.countDocuments(query);

        res.status(200).json({
            success: true,
            blogs,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blogs',
            error: error.message
        });
    }
};

// Get single blog by slug with device token based view tracking
exports.getBlogBySlug = async (req, res) => {
    try {
        const { slug } = req.params;
        const deviceToken = req.headers['x-device-token'] || req.query.deviceToken;

        const blog = await Blog.findOne({ slug })
            .populate('author', 'username email')
            .populate('category', 'name slug');

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        // Track unique view if device token is provided
        if (deviceToken) {
            try {
                const existingView = await BlogView.findOne({
                    blog: blog._id,
                    deviceToken
                });

                // Only increment view if this device hasn't viewed before
                if (!existingView) {
                    await BlogView.create({
                        blog: blog._id,
                        deviceToken,
                        ipAddress: req.ip || req.connection.remoteAddress,
                        userAgent: req.headers['user-agent']
                    });

                    blog.views += 1;
                    await blog.save();
                }
            } catch (viewError) {
                // If there's a duplicate key error, it means concurrent request, ignore it
                if (viewError.code !== 11000) {
                    console.error('Error tracking view:', viewError);
                }
            }
        } else {
            // If no device token, increment view anyway (backward compatibility)
            blog.views += 1;
            await blog.save();
        }

        res.status(200).json({
            success: true,
            blog
        });
    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog',
            error: error.message
        });
    }
};

// Get single blog by ID
exports.getBlogById = async (req, res) => {
    try {
        const { id } = req.params;

        const blog = await Blog.findById(id)
            .populate('author', 'username email')
            .populate('category', 'name slug');

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        res.status(200).json({
            success: true,
            blog
        });
    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog',
            error: error.message
        });
    }
};

// Update blog
exports.updateBlog = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Don't allow direct update of these fields
        delete updates.views;
        delete updates.likes;
        delete updates.author;

        // Get the existing blog first to check for category changes
        const existingBlog = await Blog.findById(id);
        if (!existingBlog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        // Check if slug is being updated and if it already exists
        if (updates.slug) {
            const slugExists = await Blog.findOne({
                slug: updates.slug,
                _id: { $ne: id }
            });
            if (slugExists) {
                return res.status(400).json({ message: 'Slug already exists' });
            }
        } else if (updates.title) {
            // Generate new slug if title changed but slug not provided
            updates.slug = slug(updates.title, { lower: true, strict: true });
        }

        // Handle category change
        if (updates.category && updates.category !== existingBlog.category?.toString()) {
            // Decrement old category count if exists
            if (existingBlog.category) {
                await Category.findByIdAndUpdate(
                    existingBlog.category,
                    { $inc: { blogCount: -1 } }
                );
            }

            // Increment new category count and get category name
            const newCategory = await Category.findById(updates.category);
            if (newCategory) {
                newCategory.blogCount += 1;
                await newCategory.save();
                updates.categoryName = newCategory.name;
            }
        }

        const blog = await Blog.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        )
        .populate('author', 'username email')
        .populate('category', 'name slug');

        res.status(200).json({
            success: true,
            message: 'Blog updated successfully',
            blog
        });
    } catch (error) {
        console.error('Error updating blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating blog',
            error: error.message
        });
    }
};

// Delete blog
exports.deleteBlog = async (req, res) => {
    try {
        const { id } = req.params;

        const blog = await Blog.findById(id);

        if (!blog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        // Decrement category blog count if category exists
        if (blog.category) {
            await Category.findByIdAndUpdate(
                blog.category,
                { $inc: { blogCount: -1 } }
            );
        }

        await Blog.findByIdAndDelete(id);

        res.status(200).json({
            success: true,
            message: 'Blog deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting blog:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting blog',
            error: error.message
        });
    }
};

// Get blog statistics
exports.getBlogStats = async (req, res) => {
    try {
        const totalBlogs = await Blog.countDocuments();
        const publishedBlogs = await Blog.countDocuments({ status: 'published' });
        const draftBlogs = await Blog.countDocuments({ status: 'draft' });
        const totalViews = await Blog.aggregate([
            { $group: { _id: null, total: { $sum: '$views' } } }
        ]);

        res.status(200).json({
            success: true,
            stats: {
                total: totalBlogs,
                published: publishedBlogs,
                drafts: draftBlogs,
                totalViews: totalViews[0]?.total || 0
            }
        });
    } catch (error) {
        console.error('Error fetching blog stats:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blog statistics',
            error: error.message
        });
    }
};

// Get related blogs
exports.getRelatedBlogs = async (req, res) => {
    try {
        const { slug } = req.params;
        const { limit = 3 } = req.query;

        const currentBlog = await Blog.findOne({ slug });
        if (!currentBlog) {
            return res.status(404).json({
                success: false,
                message: 'Blog not found'
            });
        }

        // Find related blogs based on category and tags
        const relatedBlogs = await Blog.find({
            _id: { $ne: currentBlog._id },
            status: 'published',
            $or: [
                { category: currentBlog.category },
                { tags: { $in: currentBlog.tags } }
            ]
        })
        .limit(parseInt(limit))
        .sort({ publishedAt: -1 })
        .populate('author', 'username')
        .lean();

        res.status(200).json({
            success: true,
            blogs: relatedBlogs
        });
    } catch (error) {
        console.error('Error fetching related blogs:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching related blogs',
            error: error.message
        });
    }
};

exports.getPerPageBlogs = async (req, res) => {
    try {
        const { page = 1, limit = 10 } = req.query;
        const skip = (page - 1) * limit;

        const blogs = await Blog.find({ status: 'published' })
            .sort({ createdAt: -1 })
            .skip(skip)
            .limit(parseInt(limit))
            .populate('author', 'username email')
            .lean();

        const total = await Blog.countDocuments({ status: 'published' });

        res.status(200).json({
            success: true,
            blogs,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching per-page blogs:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching blogs',
            error: error.message
        });
    }
};