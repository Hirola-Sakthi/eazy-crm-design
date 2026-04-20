const mongoose = require('mongoose');

const pageSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Page title is required'],
    trim: true,
    index: true
  },
  slug: {
    type: String,
    required: [true, 'Page slug is required'],
    unique: true,
    trim: true,
    lowercase: true,
    index: true
  },
  description: {
    type: String,
    trim: true
  },

  // SEO fields
  metaTitle: String,
  metaDescription: String,
  metaKeywords: [String],
  ogImage: String,

  // Page configuration
  layout: {
    type: String,
    enum: ['default', 'full-width', 'sidebar-left', 'sidebar-right'],
    default: 'default'
  },

  // Header and Footer configuration
  showHeader: {
    type: Boolean,
    default: true
  },
  showFooter: {
    type: Boolean,
    default: true
  },
  headerType: {
    type: String,
    enum: ['header1', 'header2', 'header3', 'header4'],
    default: 'header4'
  },
  footerType: {
    type: String,
    enum: ['footer1', 'footer2', 'footer3'],
    default: 'footer1'
  },

  // Sections associated with this page
  sections: [{
    sectionId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'ServiceSection'
    },
    order: {
      type: Number,
      default: 0
    },
    isActive: {
      type: Boolean,
      default: true
    }
  }],

  // Page styling
  pageStyles: {
    backgroundColor: String,
    customCSS: String,
    customClasses: [String]
  },

  // Publishing
  status: {
    type: String,
    enum: ['draft', 'published', 'archived'],
    default: 'draft'
  },
  publishedAt: Date,

  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

// Indexes for performance
pageSchema.index({ slug: 1, status: 1 });
pageSchema.index({ status: 1, isActive: 1 });
pageSchema.index({ 'sections.order': 1 });

// Pre-save hook to auto-generate slug from title if not provided
pageSchema.pre('save', function(next) {
  if (!this.slug && this.title) {
    this.slug = this.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }

  // Set publishedAt when status changes to published
  if (this.status === 'published' && !this.publishedAt) {
    this.publishedAt = new Date();
  }

  next();
});

// Method to sort sections by order
pageSchema.methods.getSortedSections = function() {
  return this.sections
    .filter(s => s.isActive)
    .sort((a, b) => (a.order || 0) - (b.order || 0));
};

module.exports = mongoose.model('Page', pageSchema);
