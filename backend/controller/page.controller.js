const Page = require('../models/page.model');
const ServiceSection = require('../models/serviceSection.model');

// @desc    Get all pages
// @route   GET /api/v1/cms/pages
// @access  Private (Admin)
const getAllPages = async (req, res) => {
  try {
    const { status, search } = req.query;

    let query = {};

    if (status) {
      query.status = status;
    }

    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { slug: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }

    const pages = await Page.find(query)
      .populate('sections.sectionId')
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: pages.length,
      data: pages
    });
  } catch (error) {
    console.error('Error fetching pages:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching pages',
      error: error.message
    });
  }
};

// @desc    Get single page by ID
// @route   GET /api/v1/cms/pages/:id
// @access  Private (Admin)
const getPageById = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id)
      .populate('sections.sectionId');

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    res.status(200).json({
      success: true,
      data: page
    });
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching page',
      error: error.message
    });
  }
};

// @desc    Get single page by slug (Public)
// @route   GET /api/v1/website/pages/:slug
// @access  Public
const getPageBySlug = async (req, res) => {
  try {
    const page = await Page.findOne({
      slug: req.params.slug,
      status: 'published',
      isActive: true
    }).populate('sections.sectionId');

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    // Filter active sections and sort by order
    const sortedSections = page.sections
      .filter(s => s.isActive && s.sectionId && s.sectionId.isActive)
      .sort((a, b) => (a.order || 0) - (b.order || 0));

    const pageData = {
      ...page.toObject(),
      sections: sortedSections
    };

    res.status(200).json({
      success: true,
      data: pageData
    });
  } catch (error) {
    console.error('Error fetching page:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching page',
      error: error.message
    });
  }
};

// @desc    Create new page
// @route   POST /api/v1/cms/pages
// @access  Private (Admin)
const createPage = async (req, res) => {
  try {
    const page = await Page.create(req.body);

    res.status(201).json({
      success: true,
      message: 'Page created successfully',
      data: page
    });
  } catch (error) {
    console.error('Error creating page:', error);
    res.status(400).json({
      success: false,
      message: 'Error creating page',
      error: error.message
    });
  }
};

// @desc    Update page
// @route   PUT /api/v1/cms/pages/:id
// @access  Private (Admin)
const updatePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    ).populate('sections.sectionId');

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Page updated successfully',
      data: page
    });
  } catch (error) {
    console.error('Error updating page:', error);
    res.status(400).json({
      success: false,
      message: 'Error updating page',
      error: error.message
    });
  }
};

// @desc    Delete page
// @route   DELETE /api/v1/cms/pages/:id
// @access  Private (Admin)
const deletePage = async (req, res) => {
  try {
    const page = await Page.findByIdAndDelete(req.params.id);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    res.status(200).json({
      success: true,
      message: 'Page deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting page:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting page',
      error: error.message
    });
  }
};

// @desc    Add section to page
// @route   POST /api/v1/cms/pages/:id/sections
// @access  Private (Admin)
const addSectionToPage = async (req, res) => {
  try {
    const { sectionId, order = 0 } = req.body;

    // Verify section exists
    const section = await ServiceSection.findById(sectionId);
    if (!section) {
      return res.status(404).json({
        success: false,
        message: 'Section not found'
      });
    }

    const page = await Page.findById(req.params.id);
    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    // Check if section already exists
    const existingSection = page.sections.find(
      s => s.sectionId.toString() === sectionId
    );

    if (existingSection) {
      return res.status(400).json({
        success: false,
        message: 'Section already added to this page'
      });
    }

    page.sections.push({
      sectionId,
      order,
      isActive: true
    });

    await page.save();

    const updatedPage = await Page.findById(req.params.id)
      .populate('sections.sectionId');

    res.status(200).json({
      success: true,
      message: 'Section added to page',
      data: updatedPage
    });
  } catch (error) {
    console.error('Error adding section to page:', error);
    res.status(400).json({
      success: false,
      message: 'Error adding section to page',
      error: error.message
    });
  }
};

// @desc    Remove section from page
// @route   DELETE /api/v1/cms/pages/:id/sections/:sectionId
// @access  Private (Admin)
const removeSectionFromPage = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    page.sections = page.sections.filter(
      s => s.sectionId.toString() !== req.params.sectionId
    );

    await page.save();

    const updatedPage = await Page.findById(req.params.id)
      .populate('sections.sectionId');

    res.status(200).json({
      success: true,
      message: 'Section removed from page',
      data: updatedPage
    });
  } catch (error) {
    console.error('Error removing section from page:', error);
    res.status(500).json({
      success: false,
      message: 'Error removing section from page',
      error: error.message
    });
  }
};

// @desc    Update section order in page
// @route   PATCH /api/v1/cms/pages/:id/sections/reorder
// @access  Private (Admin)
const reorderPageSections = async (req, res) => {
  try {
    const { sections } = req.body; // Array of { sectionId, order }

    const page = await Page.findById(req.params.id);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    // Update order for each section
    sections.forEach(({ sectionId, order }) => {
      const section = page.sections.find(
        s => s.sectionId.toString() === sectionId
      );
      if (section) {
        section.order = order;
      }
    });

    await page.save();

    const updatedPage = await Page.findById(req.params.id)
      .populate('sections.sectionId');

    res.status(200).json({
      success: true,
      message: 'Section order updated',
      data: updatedPage
    });
  } catch (error) {
    console.error('Error reordering sections:', error);
    res.status(500).json({
      success: false,
      message: 'Error reordering sections',
      error: error.message
    });
  }
};

// @desc    Toggle section visibility in page
// @route   PATCH /api/v1/cms/pages/:id/sections/:sectionId/toggle
// @access  Private (Admin)
const togglePageSection = async (req, res) => {
  try {
    const page = await Page.findById(req.params.id);

    if (!page) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    const section = page.sections.find(
      s => s.sectionId.toString() === req.params.sectionId
    );

    if (!section) {
      return res.status(404).json({
        success: false,
        message: 'Section not found in page'
      });
    }

    section.isActive = !section.isActive;
    await page.save();

    const updatedPage = await Page.findById(req.params.id)
      .populate('sections.sectionId');

    res.status(200).json({
      success: true,
      message: `Section ${section.isActive ? 'activated' : 'deactivated'}`,
      data: updatedPage
    });
  } catch (error) {
    console.error('Error toggling section:', error);
    res.status(500).json({
      success: false,
      message: 'Error toggling section',
      error: error.message
    });
  }
};

// @desc    Duplicate page
// @route   POST /api/v1/cms/pages/:id/duplicate
// @access  Private (Admin)
const duplicatePage = async (req, res) => {
  try {
    const originalPage = await Page.findById(req.params.id);

    if (!originalPage) {
      return res.status(404).json({
        success: false,
        message: 'Page not found'
      });
    }

    const newPage = new Page({
      ...originalPage.toObject(),
      _id: undefined,
      title: `${originalPage.title} (Copy)`,
      slug: `${originalPage.slug}-copy-${Date.now()}`,
      status: 'draft',
      publishedAt: undefined,
      createdAt: undefined,
      updatedAt: undefined
    });

    await newPage.save();

    res.status(201).json({
      success: true,
      message: 'Page duplicated successfully',
      data: newPage
    });
  } catch (error) {
    console.error('Error duplicating page:', error);
    res.status(500).json({
      success: false,
      message: 'Error duplicating page',
      error: error.message
    });
  }
};

module.exports = {
  getAllPages,
  getPageById,
  getPageBySlug,
  createPage,
  updatePage,
  deletePage,
  addSectionToPage,
  removeSectionFromPage,
  reorderPageSections,
  togglePageSection,
  duplicatePage
};
