const Team = require('../models/team.model');

// Create new team member
exports.createTeamMember = async (req, res) => {
    try {
        const {
            name,
            position,
            bio,
            image,
            altText,
            email,
            socialLinks,
            department,
            order,
            isActive,
            isFeatured
        } = req.body;

        // Get highest order if not provided
        let orderNum = order;
        if (orderNum === undefined) {
            const highestOrder = await Team.findOne().sort('-order');
            orderNum = highestOrder ? highestOrder.order + 1 : 0;
        }

        const teamMember = new Team({
            name,
            position,
            bio,
            image,
            altText: altText || name,
            email,
            socialLinks: socialLinks || {},
            department: department || 'General',
            order: orderNum,
            isActive: isActive !== undefined ? isActive : true,
            isFeatured: isFeatured || false
        });

        await teamMember.save();

        res.status(201).json({
            success: true,
            message: 'Team member created successfully',
            teamMember
        });
    } catch (error) {
        console.error('Error creating team member:', error);
        res.status(500).json({
            success: false,
            message: 'Error creating team member',
            error: error.message
        });
    }
};

// Get all team members
exports.getAllTeamMembers = async (req, res) => {
    try {
        const {
            page = 1,
            limit = 50,
            department,
            isActive,
            isFeatured,
            sortBy = 'order',
            order = 'asc'
        } = req.query;

        const query = {};

        if (department) query.department = department;
        if (isActive !== undefined) query.isActive = isActive === 'true';
        if (isFeatured !== undefined) query.isFeatured = isFeatured === 'true';

        const skip = (page - 1) * limit;
        const sortOrder = order === 'asc' ? 1 : -1;

        const teamMembers = await Team.find(query)
            .sort({ [sortBy]: sortOrder })
            .skip(skip)
            .limit(parseInt(limit))
            .lean();

        const total = await Team.countDocuments(query);

        res.status(200).json({
            success: true,
            teamMembers,
            pagination: {
                total,
                page: parseInt(page),
                pages: Math.ceil(total / limit),
                limit: parseInt(limit)
            }
        });
    } catch (error) {
        console.error('Error fetching team members:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching team members',
            error: error.message
        });
    }
};

// Get team member by ID
exports.getTeamMemberById = async (req, res) => {
    try {
        const { id } = req.params;

        const teamMember = await Team.findById(id);

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        res.status(200).json({
            success: true,
            teamMember
        });
    } catch (error) {
        console.error('Error fetching team member:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching team member',
            error: error.message
        });
    }
};

// Update team member
exports.updateTeamMember = async (req, res) => {
    try {
        const { id } = req.params;
        const updates = req.body;

        const teamMember = await Team.findByIdAndUpdate(
            id,
            updates,
            { new: true, runValidators: true }
        );

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Team member updated successfully',
            teamMember
        });
    } catch (error) {
        console.error('Error updating team member:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating team member',
            error: error.message
        });
    }
};

// Delete team member
exports.deleteTeamMember = async (req, res) => {
    try {
        const { id } = req.params;

        const teamMember = await Team.findByIdAndDelete(id);

        if (!teamMember) {
            return res.status(404).json({
                success: false,
                message: 'Team member not found'
            });
        }

        res.status(200).json({
            success: true,
            message: 'Team member deleted successfully'
        });
    } catch (error) {
        console.error('Error deleting team member:', error);
        res.status(500).json({
            success: false,
            message: 'Error deleting team member',
            error: error.message
        });
    }
};

// Update team member orders (bulk update)
exports.updateTeamOrders = async (req, res) => {
    try {
        const { orders } = req.body;

        const bulkOps = orders.map(item => ({
            updateOne: {
                filter: { _id: item.id },
                update: { $set: { order: item.order } }
            }
        }));

        await Team.bulkWrite(bulkOps);

        res.status(200).json({
            success: true,
            message: 'Team member orders updated successfully'
        });
    } catch (error) {
        console.error('Error updating team member orders:', error);
        res.status(500).json({
            success: false,
            message: 'Error updating team member orders',
            error: error.message
        });
    }
};

// Get departments
exports.getDepartments = async (req, res) => {
    try {
        const departments = await Team.distinct('department');

        res.status(200).json({
            success: true,
            departments
        });
    } catch (error) {
        console.error('Error fetching departments:', error);
        res.status(500).json({
            success: false,
            message: 'Error fetching departments',
            error: error.message
        });
    }
};
