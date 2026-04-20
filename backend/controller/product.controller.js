const Product = require('../models/product.model');
const slug = require('slugify');

// Create new product
exports.createProduct = async (req, res) => {
    try {
        const {
            name,
            slug: providedSlug,
            description,
            image,
            altText,
            price,
            oldPrice,
            discount,
            rating,
            category,
            tags,
            stock,
            isActive,
            isFeatured,
            order
        } = req.body;

        // Generate slug
        const generatedSlug = providedSlug || slug(name, { lower: true, strict: true });

        // Check if slug exists
        const existingProduct = await Product.findOne({ slug: generatedSlug });
        if (existingProduct) {
            return res.status(400).json({ message: 'Product with this slug already exists' });
        }

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Product.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const product = new Product({
            name,
            slug: generatedSlug,
            description,
            image,
            altText: altText || name,
            price,
            oldPrice,
            discount,
            rating,
            category: category || 'General',
            tags: tags || [],
            stock: stock || 0,
            isActive: isActive !== undefined ? isActive : true,
            isFeatured: isFeatured || false,
            order: orderNum
        });

        await product.save();

        res.status(201).json({
            success: true,
            message: 'Product created successfully',
            product
        });
    } catch (error) {
        console.error('Error creating product:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating product',
            error: error.message
        });
    }
};

// Get all products with pagination and filters
exports.getAllProducts = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 20,
            category,
            isActive,
            isFeatured,
            search,
            sortBy = 'order',
            order = 'asc',
            minPrice,
            maxPrice
        } = req.query;

        const query = {};

        if (category) query.category = category;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (isFeatured !== undefined) query.isFeatured = isFeatured === 'true';
        if (search) {
            query.$text = { $search: search };
        }
        if (minPrice || maxPrice) {
            query.price = {};
            if (minPrice) query.price.$gte = parseFloat(minPrice);
            if (maxPrice) query.price.$lte = parseFloat(maxPrice);
        }

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const products = await Product.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Product.countDocuments(query);

        res.status(200).json({
            success: true,
            products,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching products:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching products',
            error: error.message
        });
    }
};

// Get product by ID
exports.getProductById = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findById(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product',
            error: error.message
        });
    }
};

// Get product by slug
exports.getProductBySlug = async (req, res) => {
    try {
        const { slug } = req.params;

        const product = await Product.findOne({ slug });

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            product
        });
    } catch (error) {
        console.error('Error fetching product:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product',
            error: error.message
        });
    }
};

// Update product
exports.updateProduct = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // If name is being updated, update slug too
        if (updates.name && !updates.slug) {
            updates.slug = slug(updates.name, { lower: true, strict: true });
        }

        // Check if slug already exists (for different product)
        if (updates.slug) {
            const slugExists = await Product.findOne({
                slug: updates.slug,
                _id: { $ne: id }
            });
            if (slugExists) {
                return res.status(400).json({ message: 'Slug already exists' });
            }
        }

        const product = await Product.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product updated successfully',
            product
        });
    } catch (error) {
        console.error('Error updating product:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating product',
            error: error.message
        });
    }
};

// Delete product
exports.deleteProduct = async (req, res) => {
    try {
        const { id } = req.params;

        const product = await Product.findByIdAndDelete(id);

        if (!product) {
            return res.status(404).json({
                success: false,
                message: 'Product not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Product deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting product:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting product',
            error: error.message
        });
    }
};

// Update product orders (bulk update)
exports.updateProductOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Product.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Product orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating product orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating product orders',
            error: error.message
        });
    }
};

// Get product categories
exports.getProductCategories = async (req, res) => {
    try {
        const categories = await Product.distinct('category');

        res.status(200).json({
            success: true,
            categories
        });
    } catch (error) {
        console.error('Error fetching product categories:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product categories',
            error: error.message
        });
    }
};

// Get product stats
exports.getProductStats = async (req, res) => {
    try {
        const totalProducts = await Product.countDocuments();
        const activeProducts = await Product.countDocuments({ isActive: true });
        const featuredProducts = await Product.countDocuments({ isFeatured: true });
        const outOfStock = await Product.countDocuments({ stock: 0 });

        res.status(200).json({
            success: true,
            stats: {
                total: totalProducts,
                active: activeProducts,
                featured: featuredProducts,
                outOfStock
            }
        });
    } catch (error) {
        console.error('Error fetching product stats:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching product statistics',
            error: error.message
        });
    }
};
