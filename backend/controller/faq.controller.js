const FAQ = require('../models/faq.model');

// Create new FAQ
exports.createFAQ = async (req, res) => {
    try {
        const { question, answer, category, order, isActive, expanded } = req.body;

        // Get the highest order number if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await FAQ.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const faq = new FAQ({
            question,
            answer,
            category: category || 'General',
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            expanded: expanded || false
        });

        await faq.save();

        res.status(201).json({
            success: true,
            message: 'FAQ created successfully',
            faq
        });
    } catch (error) {
        console.error('Error creating FAQ:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating FAQ',
            error: error.message
        });
    }
};

// Get all FAQs with pagination and filters
exports.getAllFAQs = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            category,
            isActive,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (category) query.category = category;
        if (isActive !== undefined) query.isActive = isActive === 'true';

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const faqs = await FAQ.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await FAQ.countDocuments(query);

        res.status(200).json({
            success: true,
            faqs,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching FAQs:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching FAQs',
            error: error.message
        });
    }
};

// Get FAQ by ID
exports.getFAQById = async (req, res) => {
    try {
        const { id } = req.params;

        const faq = await FAQ.findById(id);

        if (!faq) {
            return res.status(404).json({
                success: false,
                message: 'FAQ not found'
            });
        }

        res.status(200).json({
            success: true,
            faq
        });
    } catch (error) {
        console.error('Error fetching FAQ:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching FAQ',
            error: error.message
        });
    }
};

// Update FAQ
exports.updateFAQ = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const faq = await FAQ.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!faq) {
            return res.status(404).json({
                success: false,
                message: 'FAQ not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'FAQ updated successfully',
            faq
        });
    } catch (error) {
        console.error('Error updating FAQ:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating FAQ',
            error: error.message
        });
    }
};

// Delete FAQ
exports.deleteFAQ = async (req, res) => {
    try {
        const { id } = req.params;

        const faq = await FAQ.findByIdAndDelete(id);

        if (!faq) {
            return res.status(404).json({
                success: false,
                message: 'FAQ not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'FAQ deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting FAQ:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting FAQ',
            error: error.message
        });
    }
};

// Update FAQ orders (bulk update)
exports.updateFAQOrders = async (req, res) => {
    try {
        const { orders } = req.body; // Array of { id, order }

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await FAQ.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'FAQ orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating FAQ orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating FAQ orders',
            error: error.message
        });
    }
};

// Get FAQ categories
exports.getFAQCategories = async (req, res) => {
    try {
        const categories = await FAQ.distinct('category');

        res.status(200).json({
            success: true,
            categories
        });
    } catch (error) {
        console.error('Error fetching FAQ categories:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching FAQ categories',
            error: error.message
        });
    }
};
