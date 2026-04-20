const Testimonial = require('../models/testimonial.model');

// Create new testimonial
exports.createTestimonial = async (req, res) => {
    try {
        const {
            name,
            position,
            company,
            quote,
            rating,
            avatarImage,
            brandImage,
            order,
            isActive,
            isFeatured
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Testimonial.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const testimonial = new Testimonial({
            name,
            position,
            company,
            quote,
            rating: rating || 5,
            avatarImage,
            brandImage,
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            isFeatured: isFeatured || false
        });

        await testimonial.save();

        res.status(201).json({
            success: true,
            message: 'Testimonial created successfully',
            testimonial
        });
    } catch (error) {
        console.error('Error creating testimonial:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating testimonial',
            error: error.message
        });
    }
};

// Get all testimonials
exports.getAllTestimonials = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            isActive,
            isFeatured,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (isFeatured !== undefined) query.isFeatured = isFeatured === 'true';

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const testimonials = await Testimonial.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Testimonial.countDocuments(query);

        res.status(200).json({
            success: true,
            testimonials,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching testimonials:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching testimonials',
            error: error.message
        });
    }
};

// Get testimonial by ID
exports.getTestimonialById = async (req, res) => {
    try {
        const { id } = req.params;

        const testimonial = await Testimonial.findById(id);

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: 'Testimonial not found'
            });
        }

        res.status(200).json({
            success: true,
            testimonial
        });
    } catch (error) {
        console.error('Error fetching testimonial:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching testimonial',
            error: error.message
        });
    }
};

// Update testimonial
exports.updateTestimonial = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const testimonial = await Testimonial.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: 'Testimonial not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Testimonial updated successfully',
            testimonial
        });
    } catch (error) {
        console.error('Error updating testimonial:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating testimonial',
            error: error.message
        });
    }
};

// Delete testimonial
exports.deleteTestimonial = async (req, res) => {
    try {
        const { id } = req.params;

        const testimonial = await Testimonial.findByIdAndDelete(id);

        if (!testimonial) {
            return res.status(404).json({
                success: false,
                message: 'Testimonial not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Testimonial deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting testimonial:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting testimonial',
            error: error.message
        });
    }
};

// Update testimonial orders (bulk update)
exports.updateTestimonialOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Testimonial.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Testimonial orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating testimonial orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating testimonial orders',
            error: error.message
        });
    }
};
