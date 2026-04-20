const Integration = require('../models/integration.model');

// Create new integration
exports.createIntegration = async (req, res) => {
    try {
        const {
            name,
            description,
            category,
            image,
            altText,
            link,
            order,
            isActive,
            isFeatured
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Integration.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const integration = new Integration({
            name,
            description,
            category,
            image,
            altText: altText || name,
            link,
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            isFeatured: isFeatured || false
        });

        await integration.save();

        res.status(201).json({
            success: true,
            message: 'Integration created successfully',
            integration
        });
    } catch (error) {
        console.error('Error creating integration:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating integration',
            error: error.message
        });
    }
};

// Get all integrations
exports.getAllIntegrations = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            category,
            isActive,
            isFeatured,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (category) query.category = category;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (isFeatured !== undefined) query.isFeatured = isFeatured === 'true';

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const integrations = await Integration.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Integration.countDocuments(query);

        res.status(200).json({
            success: true,
            integrations,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching integrations:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching integrations',
            error: error.message
        });
    }
};

// Get integration by ID
exports.getIntegrationById = async (req, res) => {
    try {
        const { id } = req.params;

        const integration = await Integration.findById(id);

        if (!integration) {
            return res.status(404).json({
                success: false,
                message: 'Integration not found'
            });
        }

        res.status(200).json({
            success: true,
            integration
        });
    } catch (error) {
        console.error('Error fetching integration:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching integration',
            error: error.message
        });
    }
};

// Update integration
exports.updateIntegration = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const integration = await Integration.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!integration) {
            return res.status(404).json({
                success: false,
                message: 'Integration not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Integration updated successfully',
            integration
        });
    } catch (error) {
        console.error('Error updating integration:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating integration',
            error: error.message
        });
    }
};

// Delete integration
exports.deleteIntegration = async (req, res) => {
    try {
        const { id } = req.params;

        const integration = await Integration.findByIdAndDelete(id);

        if (!integration) {
            return res.status(404).json({
                success: false,
                message: 'Integration not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Integration deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting integration:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting integration',
            error: error.message
        });
    }
};

// Update integration orders (bulk update)
exports.updateIntegrationOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Integration.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Integration orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating integration orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating integration orders',
            error: error.message
        });
    }
};

// Get integration categories
exports.getIntegrationCategories = async (req, res) => {
    try {
        const categories = await Integration.distinct('category');

        res.status(200).json({
            success: true,
            categories
        });
    } catch (error) {
        console.error('Error fetching integration categories:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching integration categories',
            error: error.message
        });
    }
};
