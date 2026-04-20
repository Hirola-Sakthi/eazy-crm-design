const mongoose = require('mongoose');

const uploadedImageSchema = new mongoose.Schema({
  url: {
    type: String,
    required: true,
    trim: true
  },
  publicId: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  fileName: {
    type: String,
    trim: true
  },
  width: {
    type: Number
  },
  height: {
    type: Number
  },
  format: {
    type: String,
    trim: true
  },
  size: {
    type: Number
  },
  folder: {
    type: String,
    trim: true,
    default: 'cms-blog-images'
  },
  tags: [{
    type: String,
    trim: true
  }],
  description: {
    type: String,
    trim: true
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

uploadedImageSchema.index({ publicId: 1 });
uploadedImageSchema.index({ folder: 1 });
uploadedImageSchema.index({ tags: 1 });
uploadedImageSchema.index({ createdAt: -1 });

uploadedImageSchema.methods.incrementUsage = async function() {
  this.usageCount += 1;
  this.lastUsedAt = new Date();
  await this.save();
};

module.exports = mongoose.model('UploadedImage', uploadedImageSchema);
