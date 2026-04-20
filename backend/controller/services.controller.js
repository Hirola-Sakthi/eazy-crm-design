const ServiceVariable = require("../models/serviceVariable.model");
const ServiceTemplate = require("../models/serviceTemplate.model");
const Service = require('../models/services.model');


exports.getServiceVariables = async (req, res) => {
  try {
    const variables = await ServiceVariable.find()
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: variables.length,
      variables
    });
  } catch (error) {
    console.error('Error fetching service variables:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service variables',
      error: error.message
    });
  }
};

exports.getServiceVariable = async (req, res) => {
  try {
    const variable = await ServiceVariable.findById(req.params.id);

    if (!variable) {
      return res.status(404).json({
        success: false,
        message: 'Service variable not found'
      });
    }

    res.status(200).json({
      success: true,
      variable
    });
  } catch (error) {
    console.error('Error fetching service variable:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service variable',
      error: error.message
    });
  }
};

exports.createServiceVariable = async (req, res) => {
  try {
    const { name, key, description, defaultValue, isActive } = req.body;

    const existingVariable = await ServiceVariable.findOne({ key });
    if (existingVariable) {
      return res.status(400).json({
        success: false,
        message: 'A variable with this key already exists'
      });
    }

    const variable = await ServiceVariable.create({
      name,
      key,
      description,
      defaultValue,
      isActive
    });

    res.status(201).json({
      success: true,
      message: 'Service variable created successfully',
      variable
    });
  } catch (error) {
    console.error('Error creating service variable:', error);
    
    // Handle validation errors
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating service variable',
      error: error.message
    });
  }
};


exports.updateServiceVariable = async (req, res) => {
  try {
    const { name, key, description, defaultValue, isActive } = req.body;

    let variable = await ServiceVariable.findById(req.params.id);

    if (!variable) {
      return res.status(404).json({
        success: false,
        message: 'Service variable not found'
      });
    }

    if (key && key !== variable.key) {
      const existingVariable = await ServiceVariable.findOne({ key });
      if (existingVariable) {
        return res.status(400).json({
          success: false,
          message: 'A variable with this key already exists'
        });
      }
    }

    variable = await ServiceVariable.findByIdAndUpdate(
      req.params.id,
      {
        name,
        key,
        description,
        defaultValue,
        isActive
      },
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Service variable updated successfully',
      variable
    });
  } catch (error) {
    console.error('Error updating service variable:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating service variable',
      error: error.message
    });
  }
};

exports.deleteServiceVariable = async (req, res) => {
  try {
    const variable = await ServiceVariable.findById(req.params.id);

    if (!variable) {
      return res.status(404).json({
        success: false,
        message: 'Service variable not found'
      });
    }

    await ServiceVariable.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Service variable deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting service variable:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting service variable',
      error: error.message
    });
  }
};



exports.getActiveServiceVariables = async (req, res) => {
  try {
    const variables = await ServiceVariable.find({ isActive: true })
      .select('name key defaultValue')
      .sort({ name: 1 });

    const variablesMap = variables.reduce((acc, variable) => {
      acc[variable.key] = variable.defaultValue;
      return acc;
    }, {});

    res.status(200).json({
      success: true,
      count: variables.length,
      variables,
      variablesMap
    });
  } catch (error) {
    console.error('Error fetching active service variables:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching active service variables',
      error: error.message
    });
  }
};


exports.getServiceTemplates = async (req, res) => {
  try {
    const { search } = req.query;
    
    let query = {};
    

    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { content: { $regex: search, $options: 'i' } }
      ];
    }

    const templates = await ServiceTemplate.find(query)
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      count: templates.length,
      templates
    });
  } catch (error) {
    console.error('Error fetching service templates:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service templates',
      error: error.message
    });
  }
};


exports.getServiceTemplate = async (req, res) => {
  try {
    const template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Service template not found'
      });
    }

    res.status(200).json({
      success: true,
      template
    });
  } catch (error) {
    console.error('Error fetching service template:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service template',
      error: error.message
    });
  }
};

exports.createServiceTemplate = async (req, res) => {
  try {
    const { name, description, content, isActive } = req.body;

    const template = await ServiceTemplate.create({
      name,
      description,
      content,
      isActive
    });

    res.status(201).json({
      success: true,
      message: 'Service template created successfully',
      template
    });
  } catch (error) {
    console.error('Error creating service template:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating service template',
      error: error.message
    });
  }
};

exports.updateServiceTemplate = async (req, res) => {
  try {
    const { name, description, content, isActive } = req.body;

    let template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Service template not found'
      });
    }

    template = await ServiceTemplate.findByIdAndUpdate(
      req.params.id,
      {
        name,
        description,
        content,
        isActive
      },
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Service template updated successfully',
      template
    });
  } catch (error) {
    console.error('Error updating service template:', error);
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating service template',
      error: error.message
    });
  }
};

exports.deleteServiceTemplate = async (req, res) => {
  try {
    const template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Service template not found'
      });
    }

    await ServiceTemplate.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Service template deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting service template:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting service template',
      error: error.message
    });
  }
};

exports.renderTemplate = async (req, res) => {
  try {
    const { values } = req.body;
    const template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    if (!template.isActive) {
      return res.status(400).json({
        success: false,
        message: 'Template is not active'
      });
    }

    const variables = await ServiceVariable.find({ isActive: true });
    const defaultValues = variables.reduce((acc, variable) => {
      acc[variable.key] = variable.defaultValue;
      return acc;
    }, {});

    const mergedValues = { ...defaultValues, ...values };

    const rendered = template.render(mergedValues);
    
    const missingVariables = template.getMissingVariables(mergedValues);

    template.usageCount += 1;
    template.lastUsedAt = new Date();
    await template.save();

    res.status(200).json({
      success: true,
      rendered,
      missingVariables,
      usedVariables: template.variables
    });
  } catch (error) {
    console.error('Error rendering template:', error);
    res.status(500).json({
      success: false,
      message: 'Error rendering template',
      error: error.message
    });
  }
};

exports.getTemplateVariables = async (req, res) => {
  try {
    const template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    const variables = template.variables;
    
    const variableDetails = await ServiceVariable.find({
      key: { $in: variables }
    });

    res.status(200).json({
      success: true,
      variables,
      variableCount: variables.length,
      variableDetails
    });
  } catch (error) {
    console.error('Error fetching template variables:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching template variables',
      error: error.message
    });
  }
};

exports.duplicateTemplate = async (req, res) => {
  try {
    const template = await ServiceTemplate.findById(req.params.id);

    if (!template) {
      return res.status(404).json({
        success: false,
        message: 'Template not found'
      });
    }

    const duplicated = await ServiceTemplate.create({
      name: `${template.name} (Copy)`,
      description: template.description,
      content: template.content,
      isActive: false
    });

    res.status(201).json({
      success: true,
      message: 'Template duplicated successfully',
      template: duplicated
    });
  } catch (error) {
    console.error('Error duplicating template:', error);
    res.status(500).json({
      success: false,
      message: 'Error duplicating template',
      error: error.message
    });
  }
};

exports.getServices = async (req, res) => {
  try {
    const { category, search, tags, isActive } = req.query;
    
    let query = {};
    
    if (category) {
      query.category = category;
    }
    
    if (isActive !== undefined) {
      query.isActive = isActive === 'true';
    }
    
    if (tags) {
      query.tags = { $in: tags.split(',') };
    }
    
    if (search) {
      query.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { shortDescription: { $regex: search, $options: 'i' } }
      ];
    }

    const services = await Service.find(query)
      .populate('templateId', 'name content')
      .sort({ order: 1, createdAt: -1 });

    res.status(200).json({
      success: true,
      count: services.length,
      services
    });
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching services',
      error: error.message
    });
  }
};

exports.getService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id)
      .populate('templateId', 'name content');

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    res.status(200).json({
      success: true,
      service
    });
  } catch (error) {
    console.error('Error fetching service:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service',
      error: error.message
    });
  }
};

exports.getServiceBySlug = async (req, res) => {
  try {
    const service = await Service.findOne({ slug: req.params.slug, isActive: true })
      .populate('templateId', 'name content');

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    await service.incrementViewCount();

    res.status(200).json({
      success: true,
      service
    });
  } catch (error) {
    console.error('Error fetching service:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching service',
      error: error.message
    });
  }
};

exports.createService = async (req, res) => {
  try {
    const {
      title,
      slug,
      shortDescription,
      description,
      features,
      price,
      duration,
      image,
      icon,
      category,
      tags,
      templateId,
      templateValues,
      isActive
    } = req.body;

    // Check title uniqueness
    const isTitleUnique = await Service.isTitleUnique(title);
    if (!isTitleUnique) {
      return res.status(400).json({
        success: false,
        message: 'A service with this title already exists. Please use a unique title.'
      });
    }

    // Check slug uniqueness
    const existingSlug = await Service.findOne({ slug });
    if (existingSlug) {
      return res.status(400).json({
        success: false,
        message: 'A service with this slug already exists'
      });
    }

    // If template is used, validate it exists
    if (templateId) {
      const template = await ServiceTemplate.findById(templateId);
      if (!template) {
        return res.status(404).json({
          success: false,
          message: 'Selected template not found'
        });
      }
    }

    // Get the highest order number and add 1
    const highestOrder = await Service.findOne().sort({ order: -1 }).select('order');
    const order = highestOrder ? highestOrder.order + 1 : 0;

    const service = await Service.create({
      title,
      slug,
      shortDescription,
      description,
      features: features?.filter(f => f.trim() !== '') || [],
      price,
      duration,
      image,
      icon,
      category,
      tags: tags || [],
      templateId: templateId || null,
      templateValues: templateValues || {},
      order,
      isActive
    });

    res.status(201).json({
      success: true,
      message: 'Service created successfully',
      service
    });
  } catch (error) {
    console.error('Error creating service:', error);
    
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `A service with this ${field} already exists`
      });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error creating service',
      error: error.message
    });
  }
};

exports.updateService = async (req, res) => {
  try {
    const {
      title,
      slug,
      shortDescription,
      description,
      features,
      price,
      duration,
      image,
      icon,
      category,
      tags,
      templateId,
      templateValues,
      isActive
    } = req.body;

    let service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    if (title && title !== service.title) {
      const isTitleUnique = await Service.isTitleUnique(title, service._id);
      if (!isTitleUnique) {
        return res.status(400).json({
          success: false,
          message: 'A service with this title already exists. Please use a unique title.'
        });
      }
    }

    if (slug && slug !== service.slug) {
      const existingSlug = await Service.findOne({ slug, _id: { $ne: service._id } });
      if (existingSlug) {
        return res.status(400).json({
          success: false,
          message: 'A service with this slug already exists'
        });
      }
    }

    if (templateId && templateId !== service.templateId?.toString()) {
      const template = await ServiceTemplate.findById(templateId);
      if (!template) {
        return res.status(404).json({
          success: false,
          message: 'Selected template not found'
        });
      }
    }

    service = await Service.findByIdAndUpdate(
      req.params.id,
      {
        title,
        slug,
        shortDescription,
        description,
        features: features?.filter(f => f.trim() !== '') || [],
        price,
        duration,
        image,
        icon,
        category,
        tags: tags || [],
        templateId: templateId || null,
        templateValues: templateValues || {},
        isActive
      },
      {
        new: true,
        runValidators: true
      }
    );

    res.status(200).json({
      success: true,
      message: 'Service updated successfully',
      service
    });
  } catch (error) {
    console.error('Error updating service:', error);
    
    if (error.code === 11000) {
      const field = Object.keys(error.keyPattern)[0];
      return res.status(400).json({
        success: false,
        message: `A service with this ${field} already exists`
      });
    }
    
    if (error.name === 'ValidationError') {
      const messages = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({
        success: false,
        message: messages.join(', ')
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error updating service',
      error: error.message
    });
  }
};

exports.deleteService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    await Service.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Service deleted successfully'
    });
  } catch (error) {
    console.error('Error deleting service:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting service',
      error: error.message
    });
  }
};

exports.updateServiceOrders = async (req, res) => {
  try {
    const { orders } = req.body;

    if (!orders || !Array.isArray(orders)) {
      return res.status(400).json({
        success: false,
        message: 'Orders array is required'
      });
    }

    const updatePromises = orders.map(({ id, order }) =>
      Service.findByIdAndUpdate(id, { order })
    );

    await Promise.all(updatePromises);

    res.status(200).json({
      success: true,
      message: 'Service orders updated successfully'
    });
  } catch (error) {
    console.error('Error updating service orders:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating service orders',
      error: error.message
    });
  }
};

exports.duplicateService = async (req, res) => {
  try {
    const service = await Service.findById(req.params.id);

    if (!service) {
      return res.status(404).json({
        success: false,
        message: 'Service not found'
      });
    }

    // Generate unique title and slug
    let duplicateTitle = `${service.title} (Copy)`;
    let counter = 1;
    while (!(await Service.isTitleUnique(duplicateTitle))) {
      duplicateTitle = `${service.title} (Copy ${counter})`;
      counter++;
    }

    const duplicateSlug = duplicateTitle
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');

    const duplicated = await Service.create({
      title: duplicateTitle,
      slug: duplicateSlug,
      shortDescription: service.shortDescription,
      description: service.description,
      features: service.features,
      price: service.price,
      duration: service.duration,
      image: service.image,
      icon: service.icon,
      category: service.category,
      tags: service.tags,
      templateId: service.templateId,
      templateValues: service.templateValues,
      isActive: false // Duplicates start as inactive
    });

    res.status(201).json({
      success: true,
      message: 'Service duplicated successfully',
      service: duplicated
    });
  } catch (error) {
    console.error('Error duplicating service:', error);
    res.status(500).json({
      success: false,
      message: 'Error duplicating service',
      error: error.message
    });
  }
};