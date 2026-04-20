const Pricing = require('../models/pricing.model');

// Create new pricing plan
exports.createPricing = async (req, res) => {
    try {
        const {
            title,
            description,
            price,
            yearlyPrice,
            currency,
            priceInfo,
            priceSuffix,
            features,
            buttonLabel,
            buttonLink,
            icon,
            image,
            darkImage,
            isPopular,
            badge,
            offer,
            order,
            isActive,
            planType
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Pricing.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const pricing = new Pricing({
            title,
            description,
            price,
            yearlyPrice,
            currency: currency || 'INR',
            priceInfo,
            priceSuffix: priceSuffix || '/ mo',
            features: features || [],
            buttonLabel: buttonLabel || 'Get started',
            buttonLink: buttonLink || '/sign-up',
            icon,
            image,
            darkImage,
            isPopular: isPopular || false,
            badge,
            offer,
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            planType: planType || 'basic'
        });

        await pricing.save();

        res.status(201).json({
            success: true,
            message: 'Pricing plan created successfully',
            pricing
        });
    } catch (error) {
        console.error('Error creating pricing plan:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating pricing plan',
            error: error.message
        });
    }
};

// Get all pricing plans
exports.getAllPricing = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            isActive,
            isPopular,
            planType,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (isPopular !== undefined) query.isPopular = isPopular === 'true';
        if (planType) query.planType = planType;

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const pricingPlans = await Pricing.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Pricing.countDocuments(query);

        res.status(200).json({
            success: true,
            pricingPlans,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching pricing plans:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching pricing plans',
            error: error.message
        });
    }
};

// Get pricing plan by ID
exports.getPricingById = async (req, res) => {
    try {
        const { id } = req.params;

        const pricing = await Pricing.findById(id);

        if (!pricing) {
            return res.status(404).json({
                success: false,
                message: 'Pricing plan not found'
            });
        }

        res.status(200).json({
            success: true,
            pricing
        });
    } catch (error) {
        console.error('Error fetching pricing plan:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching pricing plan',
            error: error.message
        });
    }
};

// Update pricing plan
exports.updatePricing = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const pricing = await Pricing.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!pricing) {
            return res.status(404).json({
                success: false,
                message: 'Pricing plan not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Pricing plan updated successfully',
            pricing
        });
    } catch (error) {
        console.error('Error updating pricing plan:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating pricing plan',
            error: error.message
        });
    }
};

// Delete pricing plan
exports.deletePricing = async (req, res) => {
    try {
        const { id } = req.params;

        const pricing = await Pricing.findByIdAndDelete(id);

        if (!pricing) {
            return res.status(404).json({
                success: false,
                message: 'Pricing plan not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Pricing plan deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting pricing plan:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting pricing plan',
            error: error.message
        });
    }
};

// Update pricing orders (bulk update)
exports.updatePricingOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Pricing.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Pricing orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating pricing orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating pricing orders',
            error: error.message
        });
    }
};
