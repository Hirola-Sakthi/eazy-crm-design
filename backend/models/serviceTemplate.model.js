const mongoose = require('mongoose');

const serviceTemplateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Template name is required'],
    trim: true
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  content: {
    type: String,
    required: [true, 'Template content is required']
  },
  isActive: {
    type: Boolean,
    default: true
  },
  usageCount: {
    type: Number,
    default: 0
  },
  lastUsedAt: {
    type: Date
  }
}, {
  timestamps: true
});


serviceTemplateSchema.index({ name: 1 });
serviceTemplateSchema.index({ isActive: 1 });


serviceTemplateSchema.virtual('variables').get(function() {
  const matches = this.content.match(/\{\{[^}]+\}\}/g);
  return matches ? [...new Set(matches)] : [];
});

serviceTemplateSchema.virtual('variableCount').get(function() {
  return this.variables.length;
});

serviceTemplateSchema.methods.render = function(values = {}) {
  let result = this.content;
  
  Object.keys(values).forEach(key => {
    const regex = new RegExp(key.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g');
    result = result.replace(regex, values[key]);
  });
  
  return result;
};

serviceTemplateSchema.methods.getMissingVariables = function(values = {}) {
  const templateVars = this.variables;
  const providedKeys = Object.keys(values);
  return templateVars.filter(v => !providedKeys.includes(v));
};

serviceTemplateSchema.statics.renderById = async function(templateId, values = {}) {
  const template = await this.findById(templateId);
  if (!template) {
    throw new Error('Template not found');
  }
  
  template.usageCount += 1;
  template.lastUsedAt = new Date();
  await template.save();
  
  return template.render(values);
};

module.exports = mongoose.model('ServiceTemplate', serviceTemplateSchema);