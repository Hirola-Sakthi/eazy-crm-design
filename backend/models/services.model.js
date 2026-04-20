const mongoose = require('mongoose');

const serviceSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Service title is required'],
    unique: true,
    trim: true
  },
  slug: {
    type: String,
    required: [true, 'Slug is required'],
    unique: true,
    trim: true,
    lowercase: true
  },
  shortDescription: {
    type: String,
    trim: true,
    maxlength: [200, 'Short description cannot exceed 200 characters']
  },
  description: {
    type: String,
    trim: true
  },
  features: [{
    type: String,
    trim: true
  }],
  price: {
    type: String,
    trim: true
  },
  duration: {
    type: String,
    trim: true
  },
  image: {
    type: String,
    trim: true
  },
  icon: {
    type: String,
    trim: true
  },
  // Hero Section Configuration
  heroConfig: {
    heroImage: String,
    leftImage: String,
    rightImage: String,
    buttonText: String,
    buttonLink: String,
    secondaryButtonText: String,
    secondaryButtonLink: String,
    gradientFrom: {
      type: String,
      default: '#667eea'
    },
    gradientTo: {
      type: String,
      default: '#764ba2'
    },
    showFeatures: {
      type: Boolean,
      default: true
    },
    featuresLimit: {
      type: Number,
      default: 5
    }
  },
  category: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  templateId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'ServiceTemplate',
    default: null
  },
  templateValues: {
    type: Map,
    of: String,
    default: {}
  },
  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  },
  viewCount: {
    type: Number,
    default: 0
  },
  lastViewedAt: {
    type: Date
  }
}, {
  timestamps: true
});

serviceSchema.index({ slug: 1 });
serviceSchema.index({ title: 1 });
serviceSchema.index({ category: 1 });
serviceSchema.index({ isActive: 1 });
serviceSchema.index({ order: 1 });
serviceSchema.index({ tags: 1 });

serviceSchema.pre('save', function(next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

serviceSchema.methods.incrementViewCount = async function() {
  this.viewCount += 1;
  this.lastViewedAt = new Date();
  await this.save();
};

serviceSchema.statics.isTitleUnique = async function(title, excludeId = null) {
  const query = { title: { $regex: new RegExp(`^${title}$`, 'i') } };
  if (excludeId) {
    query._id = { $ne: excludeId };
  }
  const existing = await this.findOne(query);
  return !existing;
};

serviceSchema.virtual('template', {
  ref: 'ServiceTemplate',
  localField: 'templateId',
  foreignField: '_id',
  justOne: true
});

module.exports = mongoose.model('Service', serviceSchema);