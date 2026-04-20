const mongoose = require('mongoose');

const serviceVariableSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, 'Variable name is required'],
    trim: true
  },
  key: {
    type: String,
    required: [true, 'Variable key is required'],
    unique: true,
    trim: true,
    validate: {
      validator: function(v) {
        return /^\{\{[a-zA-Z_][a-zA-Z0-9_]*\}\}$/.test(v);
      },
      message: 'Key must be in format {{variable_name}}'
    }
  },
  description: {
    type: String,
    trim: true,
    default: ''
  },
  defaultValue: {
    type: String,
    trim: true,
    default: ''
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

serviceVariableSchema.index({ key: 1 });
serviceVariableSchema.index({ isActive: 1 });

serviceVariableSchema.virtual('keyName').get(function() {
  return this.key.replace(/^\{\{|\}\}$/g, '');
});

module.exports = mongoose.model('ServiceVariable', serviceVariableSchema);