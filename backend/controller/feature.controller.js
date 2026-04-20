const Feature = require('../models/feature.model');

// Create new feature
exports.createFeature = async (req, res) => {
    try {
        const {
            title,
            description,
            icon,
            iconType,
            lightIcon,
            darkIcon,
            image,
            link,
            category,
            step,
            backgroundColor,
            order,
            isActive,
            section
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Feature.findOne({ section: section || 'main' }).sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const feature = new Feature({
            title,
            description,
            icon,
            iconType: iconType || 'class',
            lightIcon,
            darkIcon,
            image,
            link: link || { text: '', href: '' },
            category: category || 'General',
            step,
            backgroundColor,
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            section: section || 'main'
        });

        await feature.save();

        res.status(201).json({
            success: true,
            message: 'Feature created successfully',
            feature
        });
    } catch (error) {
        console.error('Error creating feature:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating feature',
            error: error.message
        });
    }
};

// Get all features
exports.getAllFeatures = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            category,
            section,
            isActive,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (category) query.category = category;
        if (section) query.section = section;
        if (isActive !== undefined) query.isActive = isActive === 'true';

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const features = await Feature.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Feature.countDocuments(query);

        res.status(200).json({
            success: true,
            features,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching features:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching features',
            error: error.message
        });
    }
};

// Get feature by ID
exports.getFeatureById = async (req, res) => {
    try {
        const { id } = req.params;

        const feature = await Feature.findById(id);

        if (!feature) {
            return res.status(404).json({
                success: false,
                message: 'Feature not found'
            });
        }

        res.status(200).json({
            success: true,
            feature
        });
    } catch (error) {
        console.error('Error fetching feature:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching feature',
            error: error.message
        });
    }
};

// Update feature
exports.updateFeature = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const feature = await Feature.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!feature) {
            return res.status(404).json({
                success: false,
                message: 'Feature not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Feature updated successfully',
            feature
        });
    } catch (error) {
        console.error('Error updating feature:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating feature',
            error: error.message
        });
    }
};

// Delete feature
exports.deleteFeature = async (req, res) => {
    try {
        const { id } = req.params;

        const feature = await Feature.findByIdAndDelete(id);

        if (!feature) {
            return res.status(404).json({
                success: false,
                message: 'Feature not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Feature deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting feature:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting feature',
            error: error.message
        });
    }
};

// Update feature orders (bulk update)
exports.updateFeatureOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Feature.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Feature orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating feature orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating feature orders',
            error: error.message
        });
    }
};

// Get feature categories
exports.getFeatureCategories = async (req, res) => {
    try {
        const categories = await Feature.distinct('category');

        res.status(200).json({
            success: true,
            categories
        });
    } catch (error) {
        console.error('Error fetching feature categories:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching feature categories',
            error: error.message
        });
    }
};

// Get feature sections
exports.getFeatureSections = async (req, res) => {
    try {
        const sections = await Feature.distinct('section');

        res.status(200).json({
            success: true,
            sections
        });
    } catch (error) {
        console.error('Error fetching feature sections:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching feature sections',
            error: error.message
        });
    }
};
