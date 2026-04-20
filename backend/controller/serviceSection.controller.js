const ServiceSection = require('../models/serviceSection.model');

// Create a new service section
const createServiceSection = async (req, res) => {
  try {
    const section = await ServiceSection.create(req.body);
    res.status(201).json({
      success: true,
      data: section
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Get all service sections or filter by service name
const getAllServiceSections = async (req, res) => {
  try {
    const { serviceName, sectionType, isActive } = req.query;
    const query = {};

    if (serviceName) query.serviceName = serviceName;
    if (sectionType) query.sectionType = sectionType;
    if (isActive !== undefined) query.isActive = isActive === 'true';

    const sections = await ServiceSection.find(query).sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: sections.length,
      data: sections
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get a single service section by ID
const getServiceSectionById = async (req, res) => {
  try {
    const section = await ServiceSection.findById(req.params.id);

    if (!section) {
      return res.status(404).json({
        success: false,
        error: 'Service section not found'
      });
    }

    res.status(200).json({
      success: true,
      data: section
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get sections by service name
const getSectionsByService = async (req, res) => {
  try {
    const { serviceName } = req.params;
    const sections = await ServiceSection.find({
      serviceName,
      isActive: true
    }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: sections.length,
      data: sections
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get sections by service slug
const getSectionsBySlug = async (req, res) => {
  try {
    const { slug } = req.params;
    const sections = await ServiceSection.find({
      serviceSlug: slug,
      isActive: true
    }).sort({ order: 1 });

    res.status(200).json({
      success: true,
      count: sections.length,
      data: sections
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update a service section
const updateServiceSection = async (req, res) => {
  try {
    const section = await ServiceSection.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!section) {
      return res.status(404).json({
        success: false,
        error: 'Service section not found'
      });
    }

    res.status(200).json({
      success: true,
      data: section
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Delete a service section
const deleteServiceSection = async (req, res) => {
  try {
    const section = await ServiceSection.findByIdAndDelete(req.params.id);

    if (!section) {
      return res.status(404).json({
        success: false,
        error: 'Service section not found'
      });
    }

    res.status(200).json({
      success: true,
      data: {}
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Update section orders in bulk
const updateSectionOrders = async (req, res) => {
  try {
    const { sections } = req.body;

    if (!Array.isArray(sections)) {
      return res.status(400).json({
        success: false,
        error: 'Sections must be an array'
      });
    }

    const updatePromises = sections.map(({ id, order }) =>
      ServiceSection.findByIdAndUpdate(id, { order }, { new: true })
    );

    await Promise.all(updatePromises);

    res.status(200).json({
      success: true,
      message: 'Section orders updated successfully'
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Toggle section visibility
const toggleSectionVisibility = async (req, res) => {
  try {
    const section = await ServiceSection.findById(req.params.id);

    if (!section) {
      return res.status(404).json({
        success: false,
        error: 'Service section not found'
      });
    }

    section.isActive = !section.isActive;
    await section.save();

    res.status(200).json({
      success: true,
      data: section
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Duplicate a service section
const duplicateServiceSection = async (req, res) => {
  try {
    const originalSection = await ServiceSection.findById(req.params.id);

    if (!originalSection) {
      return res.status(404).json({
        success: false,
        error: 'Service section not found'
      });
    }

    const sectionData = originalSection.toObject();
    delete sectionData._id;
    delete sectionData.createdAt;
    delete sectionData.updatedAt;

    sectionData.title = `${sectionData.title} (Copy)`;

    const duplicatedSection = await ServiceSection.create(sectionData);

    res.status(201).json({
      success: true,
      data: duplicatedSection
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

module.exports = {
  createServiceSection,
  getAllServiceSections,
  getServiceSectionById,
  getSectionsByService,
  getSectionsBySlug,
  updateServiceSection,
  deleteServiceSection,
  updateSectionOrders,
  toggleSectionVisibility,
  duplicateServiceSection
};
