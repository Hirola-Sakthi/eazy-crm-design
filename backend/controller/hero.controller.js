const Hero = require('../models/hero.model');

// Create new hero section
exports.createHero = async (req, res) => {
    try {
        const {
            title,
            subtitle,
            description,
            primaryButtonText,
            primaryButtonLink,
            secondaryButtonText,
            secondaryButtonLink,
            image,
            backgroundImage,
            videoUrl,
            stats,
            page,
            variant,
            isActive,
            order
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Hero.findOne({ page: page || 'home' }).sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const hero = new Hero({
            title,
            subtitle,
            description,
            primaryButtonText: primaryButtonText || 'Get Started',
            primaryButtonLink: primaryButtonLink || '/sign-up',
            secondaryButtonText,
            secondaryButtonLink,
            image,
            backgroundImage,
            videoUrl,
            stats: stats || [],
            page: page || 'home',
            variant: variant || 'default',
            isActive: isActive !== undefined ? isActive : true,
            order: orderNum
        });

        await hero.save();

        res.status(201).json({
            success: true,
            message: 'Hero section created successfully',
            hero
        });
    } catch (error) {
        console.error('Error creating hero section:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating hero section',
            error: error.message
        });
    }
};

// Get all hero sections
exports.getAllHeroes = async (req, res) => {
    try {
        const {
            page,
            isActive,
            variant,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (page) query.page = page;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (variant) query.variant = variant;

        const sortOrder = order === 'asc' ? 1 : -1;

        const heroes = await Hero.find(query)
            .sort({ [sortBy]: sortOrder })
            .lean();

        res.status(200).json({
            success: true,
            heroes
        });
    } catch (error) {
        console.error('Error fetching hero sections:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching hero sections',
            error: error.message
        });
    }
};

// Get hero by ID
exports.getHeroById = async (req, res) => {
    try {
        const { id } = req.params;

        const hero = await Hero.findById(id);

        if (!hero) {
            return res.status(404).json({
                success: false,
                message: 'Hero section not found'
            });
        }

        res.status(200).json({
            success: true,
            hero
        });
    } catch (error) {
        console.error('Error fetching hero section:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching hero section',
            error: error.message
        });
    }
};

// Get hero by page
exports.getHeroByPage = async (req, res) => {
    try {
        const { page } = req.params;

        const hero = await Hero.findOne({ page, isActive: true }).sort({ order: 1 });

        if (!hero) {
            return res.status(404).json({
                success: false,
                message: 'Hero section not found for this page'
            });
        }

        res.status(200).json({
            success: true,
            hero
        });
    } catch (error) {
        console.error('Error fetching hero section:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching hero section',
            error: error.message
        });
    }
};

// Update hero section
exports.updateHero = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const hero = await Hero.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!hero) {
            return res.status(404).json({
                success: false,
                message: 'Hero section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Hero section updated successfully',
            hero
        });
    } catch (error) {
        console.error('Error updating hero section:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating hero section',
            error: error.message
        });
    }
};

// Delete hero section
exports.deleteHero = async (req, res) => {
    try {
        const { id } = req.params;

        const hero = await Hero.findByIdAndDelete(id);

        if (!hero) {
            return res.status(404).json({
                success: false,
                message: 'Hero section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Hero section deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting hero section:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting hero section',
            error: error.message
        });
    }
};

// Update hero orders
exports.updateHeroOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Hero.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Hero orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating hero orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating hero orders',
            error: error.message
        });
    }
};
