const mongoose = require('mongoose');

// This model manages the order and visibility of sections on the website
const siteSectionSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Section name is required'],
        trim: true,
        unique: true
    },
    displayName: {
        type: String,
        required: [true, 'Display name is required'],
        trim: true
    },
    description: {
        type: String,
        trim: true,
        default: ''
    },
    page: {
        type: String,
        required: [true, 'Page is required'],
        enum: ['home', 'about', 'pricing', 'features', 'contact', 'blog', 'shop', 'all'],
        default: 'home'
    },
    order: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    settings: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },
    // Reference to the content type this section displays
    contentType: {
        type: String,
        enum: ['hero', 'features', 'testimonials', 'pricing', 'team', 'faq', 'blog', 'products', 'integrations', 'cta', 'footer', 'custom'],
        required: true
    },
    // Custom heading for the section
    heading: {
        type: String,
        default: ''
    },
    subheading: {
        type: String,
        default: ''
    },
    // Background settings
    background: {
        type: {
            type: String,
            enum: ['color', 'gradient', 'image', 'none'],
            default: 'none'
        },
        value: {
            type: String,
            default: ''
        }
    },
    // Layout variant
    variant: {
        type: String,
        default: 'default'
    },
    // Number of items to display (for lists)
    itemsToShow: {
        type: Number,
        default: null
    }
}, {
    timestamps: true
});

// Indexes
siteSectionSchema.index({ page: 1, order: 1 });
siteSectionSchema.index({ isActive: 1 });
siteSectionSchema.index({ name: 1 }, { unique: true });

module.exports = mongoose.model('SiteSection', siteSectionSchema);
