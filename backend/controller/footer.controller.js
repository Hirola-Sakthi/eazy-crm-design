const { FooterSection, SocialLink, FooterSettings } = require('../models/footer.model');

// ==================== Footer Sections ====================

// Create footer section
exports.createFooterSection = async (req, res) => {
    try {
        const { title, links, order, isActive } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await FooterSection.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const footerSection = new FooterSection({
            title,
            links: links || [],
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true
        });

        await footerSection.save();

        res.status(201).json({
            success: true,
            message: 'Footer section created successfully',
            footerSection
        });
    } catch (error) {
        console.error('Error creating footer section:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating footer section',
            error: error.message
        });
    }
};

// Get all footer sections
exports.getAllFooterSections = async (req, res) => {
    try {
        const { isActive, sortBy = 'order', order = 'asc' } = req.query;

        const query = {};
        if (isActive !== undefined) query.isActive = isActive === 'true';

        const sortOrder = order === 'asc' ? 1 : -1;

        const footerSections = await FooterSection.find(query)
            .sort({ [sortBy]: sortOrder })
            .lean();

        res.status(200).json({
            success: true,
            footerSections
        });
    } catch (error) {
        console.error('Error fetching footer sections:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching footer sections',
            error: error.message
        });
    }
};

// Get footer section by ID
exports.getFooterSectionById = async (req, res) => {
    try {
        const { id } = req.params;

        const footerSection = await FooterSection.findById(id);

        if (!footerSection) {
            return res.status(404).json({
                success: false,
                message: 'Footer section not found'
            });
        }

        res.status(200).json({
            success: true,
            footerSection
        });
    } catch (error) {
        console.error('Error fetching footer section:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching footer section',
            error: error.message
        });
    }
};

// Update footer section
exports.updateFooterSection = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const footerSection = await FooterSection.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!footerSection) {
            return res.status(404).json({
                success: false,
                message: 'Footer section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Footer section updated successfully',
            footerSection
        });
    } catch (error) {
        console.error('Error updating footer section:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating footer section',
            error: error.message
        });
    }
};

// Delete footer section
exports.deleteFooterSection = async (req, res) => {
    try {
        const { id } = req.params;

        const footerSection = await FooterSection.findByIdAndDelete(id);

        if (!footerSection) {
            return res.status(404).json({
                success: false,
                message: 'Footer section not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Footer section deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting footer section:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting footer section',
            error: error.message
        });
    }
};

// Update footer section orders
exports.updateFooterSectionOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await FooterSection.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Footer section orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating footer section orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating footer section orders',
            error: error.message
        });
    }
};

// ==================== Social Links ====================

// Create social link
exports.createSocialLink = async (req, res) => {
    try {
        const { platform, href, iconClass, order, isActive } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await SocialLink.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const socialLink = new SocialLink({
            platform,
            href,
            iconClass,
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true
        });

        await socialLink.save();

        res.status(201).json({
            success: true,
            message: 'Social link created successfully',
            socialLink
        });
    } catch (error) {
        console.error('Error creating social link:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating social link',
            error: error.message
        });
    }
};

// Get all social links
exports.getAllSocialLinks = async (req, res) => {
    try {
        const { isActive, sortBy = 'order', order = 'asc' } = req.query;

        const query = {};
        if (isActive !== undefined) query.isActive = isActive === 'true';

        const sortOrder = order === 'asc' ? 1 : -1;

        const socialLinks = await SocialLink.find(query)
            .sort({ [sortBy]: sortOrder })
            .lean();

        res.status(200).json({
            success: true,
            socialLinks
        });
    } catch (error) {
        console.error('Error fetching social links:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching social links',
            error: error.message
        });
    }
};

// Update social link
exports.updateSocialLink = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const socialLink = await SocialLink.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!socialLink) {
            return res.status(404).json({
                success: false,
                message: 'Social link not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Social link updated successfully',
            socialLink
        });
    } catch (error) {
        console.error('Error updating social link:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating social link',
            error: error.message
        });
    }
};

// Delete social link
exports.deleteSocialLink = async (req, res) => {
    try {
        const { id } = req.params;

        const socialLink = await SocialLink.findByIdAndDelete(id);

        if (!socialLink) {
            return res.status(404).json({
                success: false,
                message: 'Social link not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Social link deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting social link:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting social link',
            error: error.message
        });
    }
};

// Update social link orders
exports.updateSocialLinkOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await SocialLink.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Social link orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating social link orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating social link orders',
            error: error.message
        });
    }
};

// ==================== Footer Settings ====================

// Get footer settings
exports.getFooterSettings = async (req, res) => {
    try {
        let settings = await FooterSettings.findOne();

        // Create default settings if none exist
        if (!settings) {
            settings = await FooterSettings.create({
                companyName: 'Eazy',
                copyrightText: '© {year} All rights reserved.'
            });
        }

        res.status(200).json({
            success: true,
            settings
        });
    } catch (error) {
        console.error('Error fetching footer settings:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching footer settings',
            error: error.message
        });
    }
};

// Update footer settings
exports.updateFooterSettings = async (req, res) => {
    try {
        const updates = req.body;

        let settings = await FooterSettings.findOne();

        if (!settings) {
            settings = await FooterSettings.create(updates);
        } else {
            settings = await FooterSettings.findByIdAndUpdate(
                settings._id,
                updates,
                { new: true, runValidators: true }
            );
        }

        res.status(200).json({
            success: true,
            message: 'Footer settings updated successfully',
            settings
        });
    } catch (error) {
        console.error('Error updating footer settings:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating footer settings',
            error: error.message
        });
    }
};

// Get complete footer data
exports.getCompleteFooter = async (req, res) => {
    try {
        const [footerSections, socialLinks, settings] = await Promise.all([
            FooterSection.find({ isActive: true }).sort({ order: 1 }).lean(),
            SocialLink.find({ isActive: true }).sort({ order: 1 }).lean(),
            FooterSettings.findOne().lean()
        ]);

        res.status(200).json({
            success: true,
            footer: {
                sections: footerSections,
                socialLinks,
                settings: settings || {
                    companyName: 'Eazy',
                    copyrightText: '© {year} All rights reserved.'
                }
            }
        });
    } catch (error) {
        console.error('Error fetching complete footer:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching complete footer',
            error: error.message
        });
    }
};
