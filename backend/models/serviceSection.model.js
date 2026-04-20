const mongoose = require('mongoose');

const serviceSectionSchema = new mongoose.Schema({
  serviceName: {
    type: String,
    required: [true, 'Service name is required'],
    trim: true,
    index: true
  },
  serviceSlug: {
    type: String,
    required: [true, 'Service slug is required'],
    trim: true,
    lowercase: true,
    index: true
  },
  sectionType: {
    type: String,
    required: false, // Made optional to support multiple templates
    enum: [
      'features_grid',     // Features with icons in grid
      'process_steps',     // Step-by-step process
      'why_choose',        // Why choose us / Benefits
      'content_blocks',    // Content blocks with images
      'stats_counter',     // Statistics and metrics
      'testimonials',      // Customer reviews and testimonials
      'cta_section',       // Call-to-action sections
      'parallax_content',  // Parallax scrolling with left content and right image
      'sticky_content',    // Sticky navigation with scrolling content sections
      'faq_accordion',     // FAQ section with accordion
      'about_accordion',   // About section with accordion dropdown (Hirola-style)
      'features_showcase', // Features showcase with icon grid (MyBillbook style)
      'info_cards',        // Info cards with carousel on mobile (MyBillbook style)
      'text_content',      // Simple text content section with title and rich text
      'features_cards_carousel',  // Feature cards with carousel on mobile
      'features_list_expandable', // Expandable features list (Read More)
      'custom_html'        // Custom HTML section with editor
    ]
  },
  templateVariant: {
    type: String,
    enum: ['variant_1', 'variant_2', 'variant_3'],
    default: 'variant_1'
  },

  // Multiple templates configuration - allows selecting and configuring multiple templates
  templates: [{
    templateType: {
      type: String,
      required: true,
      enum: [
        'features_grid',
        'process_steps',
        'why_choose',
        'content_blocks',
        'stats_counter',
        'testimonials',
        'cta_section',
        'parallax_content',
        'sticky_content',
        'faq_accordion',
        'about_accordion',
        'features_showcase',
        'info_cards',
        'text_content',
        'features_cards_carousel',
        'features_list_expandable',
        'custom_html'
      ]
    },
    templateVariant: {
      type: String,
      enum: ['variant_1', 'variant_2', 'variant_3'],
      default: 'variant_1'
    },
    title: String,
    subtitle: String,
    description: String,
    htmlContent: String,
    cssContent: String,
    layoutConfig: {
      columns: {
        type: Number,
        default: 3,
        min: 1,
        max: 4
      },
      cardStyle: {
        type: String,
        enum: ['bordered', 'shadowed', 'minimal', 'colored'],
        default: 'bordered'
      },
      alignment: {
        type: String,
        enum: ['left', 'center', 'right'],
        default: 'center'
      },
      spacing: {
        type: String,
        enum: ['compact', 'normal', 'spacious'],
        default: 'normal'
      }
    },
    contentItems: [{
      type: {
        type: String,
        enum: ['card', 'accordion_item', 'feature', 'step', 'parallax_block', 'content_section'],
        default: 'card'
      },
      title: String,
      description: String,
      image: String,
      icon: String,
      link: String,
      linkText: String,
      number: String,
      htmlContent: String,
      order: {
        type: Number,
        default: 0
      },
      isExpanded: {
        type: Boolean,
        default: false
      }
    }],
    sectionStyles: {
      containerClass: String,
      backgroundColor: String,
      textColor: String,
      headingColor: String,
      padding: String,
      margin: String,
      customClasses: [String]
    },
    order: {
      type: Number,
      default: 0
    }
  }],
  title: {
    type: String,
    trim: true
  },
  subtitle: {
    type: String,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  htmlContent: {
    type: String, // For custom HTML editing
    trim: true
  },
  cssContent: {
    type: String, // For custom CSS
    trim: true
  },

  // Configuration for section layout
  layoutConfig: {
    columns: {
      type: Number,
      default: 3, // 2, 3, or 4 columns for grids
      min: 1,
      max: 4
    },
    cardStyle: {
      type: String,
      enum: ['bordered', 'shadowed', 'minimal', 'colored'],
      default: 'bordered'
    },
    alignment: {
      type: String,
      enum: ['left', 'center', 'right'],
      default: 'center'
    },
    spacing: {
      type: String,
      enum: ['compact', 'normal', 'spacious'],
      default: 'normal'
    }
  },

  // Dynamic content items (for cards, features, etc.)
  contentItems: [{
    type: {
      type: String,
      enum: ['card', 'accordion_item', 'feature', 'step', 'parallax_block', 'content_section'],
      default: 'card'
    },
    title: String,
    description: String,
    image: String,
    icon: String,
    link: String,
    linkText: String,
    number: String,
    htmlContent: String, // Custom HTML for this item
    order: {
      type: Number,
      default: 0
    },
    isExpanded: {
      type: Boolean,
      default: false // For accordion items
    }
  }],

  // Section styling
  sectionStyles: {
    containerClass: String,
    backgroundColor: String,
    textColor: String,
    headingColor: String,
    padding: String,
    margin: String,
    customClasses: [String]
  },

  order: {
    type: Number,
    default: 0
  },
  isActive: {
    type: Boolean,
    default: true
  }
}, {
  timestamps: true
});

serviceSectionSchema.index({ serviceName: 1, order: 1 });
serviceSectionSchema.index({ serviceSlug: 1, order: 1 });
serviceSectionSchema.index({ sectionType: 1 });
serviceSectionSchema.index({ isActive: 1 });

// Pre-save hook to auto-generate serviceSlug from serviceName if not provided
serviceSectionSchema.pre('save', function(next) {
  if (!this.serviceSlug && this.serviceName) {
    this.serviceSlug = this.serviceName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
  next();
});

module.exports = mongoose.model('ServiceSection', serviceSectionSchema);
