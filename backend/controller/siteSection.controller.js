const SiteSection = require('../models/siteSection.model');

// Create new site section
exports.createSiteSection = async (req, res) => {
    try {
        const {
            name,
            displayName,
            description,
            page,
            order,
            isActive,
            settings,
            contentType,
            heading,
            subheading,
            background,
            variant,
            itemsToShow
        } = req.body;

        // Check if section name already exists
        const existingSection = await SiteSection.findOne({ name });
        if (existingSection) {
            return res.status(400).json({
                success: false,
                message: 'Section with this name already exists'
            });
        }

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await SiteSection.findOne({ page: page || 'home' }).sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const siteSection = new SiteSection({
            name,
            displayName,
            description,
            page: page || 'home',
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            settings: settings || {},
            contentType,
            heading,
            subheading,
            background: background || { type: 'none', value: '' },
            variant: variant || 'default',
            itemsToShow
        });

        await siteSection.save();

        res.status(201).json({
            success: true,
            message: 'Site section created successfully',
            siteSection
        });
    } catch (error) {
        console.error('Error creating site section:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating site section',
            error: error.message
        });
    }
};

// Get all site sections
exports.getAllSiteSections = async (req, res) => {
    try {
        const {
            page,
            isActive,
            contentType,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (page) query.page = page;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (contentType) query.contentType = contentType;

        const sortOrder = order === 'asc' ? 1 : -1;

        const siteSections = await SiteSection.find(query)
            .sort({ [sortBy]: sortOrder })
            .lean();

        res.status(200).json({
            success: true,
            siteSections
        });
    } catch (error) {
        console.error('Error fetching site sections:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching site sections',
            error: error.message
        });
    }
};

// Get site section by ID
exports.getSiteSectionById = async (req, res) => {
    try {
        const { id } = req.params;

        const siteSection = await SiteSection.findById(id);

        if (!siteSection) {
            return res.status(404).json({
                success: false,
                message: 'Site section not found'
            });
        }

        res.status(200).json({
            success: true,
            siteSection
        });
    } catch (error) {
        console.error('Error fetching site section:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching site section',
            error: error.message
        });
    }
};

// Get site section by name
exports.getSiteSectionByName = async (req, res) => {
    try {
        const { name } = req.params;

        const siteSection = await SiteSection.findOne({ name });

        if (!siteSection) {
            return res.status(404).json({
                success: false,
                message: 'Site section not found'
            });
        }

        res.status(200).json({
            success: true,
            siteSection
        });
    } catch (error) {
        console.error('Error fetching site section:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching site section',
            error: error.message
        });
    }
};

// Update site section
exports.updateSiteSection = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        // Check if name is being changed and if new name already exists
        if (updates.name) {
            const existingSection = await SiteSection.findOne({
                name: updates.name,
                _id: { $ne: id }
            });
            if (existingSection) {
                return res.status(400).json({
                    success: false,
                    message: 'Section with this name already exists'
                });
            }
        }

        const siteSection = await SiteSection.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!siteSection) {
            return res.status(404).json({
                success: false,
                message: 'Site section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Site section updated successfully',
            siteSection
        });
    } catch (error) {
        console.error('Error updating site section:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating site section',
            error: error.message
        });
    }
};

// Delete site section
exports.deleteSiteSection = async (req, res) => {
    try {
        const { id } = req.params;

        const siteSection = await SiteSection.findByIdAndDelete(id);

        if (!siteSection) {
            return res.status(404).json({
                success: false,
                message: 'Site section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Site section deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting site section:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting site section',
            error: error.message
        });
    }
};

// Update site section orders (bulk update)
exports.updateSiteSectionOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await SiteSection.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Site section orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating site section orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating site section orders',
            error: error.message
        });
    }
};

// Get sections by page with content
exports.getPageSections = async (req, res) => {
    try {
        const { page } = req.params;

        const siteSections = await SiteSection.find({
            page: { $in: [page, 'all'] },
            isActive: true
        })
        .sort({ order: 1 })
        .lean();

        res.status(200).json({
            success: true,
            siteSections
        });
    } catch (error) {
        console.error('Error fetching page sections:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching page sections',
            error: error.message
        });
    }
};

// Toggle section visibility
exports.toggleSectionVisibility = async (req, res) => {
    try {
        const { id } = req.params;

        const siteSection = await SiteSection.findById(id);

        if (!siteSection) {
            return res.status(404).json({
                success: false,
                message: 'Site section not found'
            });
        }

        siteSection.isActive = !siteSection.isActive;
        await siteSection.save();

        res.status(200).json({
            success: true,
            message: `Section ${siteSection.isActive ? 'activated' : 'deactivated'} successfully`,
            siteSection
        });
    } catch (error) {
        console.error('Error toggling section visibility:', error);
        res.status(500).json({
            success: false,
            message: 'Error toggling section visibility',
            error: error.message
        });
    }
};
