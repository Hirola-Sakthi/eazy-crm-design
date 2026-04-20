const mongoose = require('mongoose');

// Schema for individual footer links
const footerLinkSchema = new mongoose.Schema({
    label: {
        type: String,
        required: true,
        trim: true
    },
    href: {
        type: String,
        required: true,
        trim: true
    },
    isExternal: {
        type: Boolean,
        default: false
    },
    order: {
        type: Number,
        default: 0
    }
}, { _id: true });

// Schema for footer sections (groups of links)
const footerSectionSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Section title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    links: [footerLinkSchema],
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

footerSectionSchema.index({ order: 1 });

// Schema for social links
const socialLinkSchema = new mongoose.Schema({
    platform: {
        type: String,
        required: true,
        trim: true
    },
    href: {
        type: String,
        required: true,
        trim: true
    },
    iconClass: {
        type: String,
        required: true,
        trim: true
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

socialLinkSchema.index({ order: 1 });

// Schema for footer settings
const footerSettingsSchema = new mongoose.Schema({
    companyName: {
        type: String,
        default: 'Eazy'
    },
    companyDescription: {
        type: String,
        default: ''
    },
    copyrightText: {
        type: String,
        default: '© {year} All rights reserved.'
    },
    showAppStoreLinks: {
        type: Boolean,
        default: true
    },
    appStoreLink: {
        type: String,
        default: '#'
    },
    playStoreLink: {
        type: String,
        default: '#'
    },
    logoLight: {
        type: String,
        default: ''
    },
    logoDark: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
});

const FooterSection = mongoose.model('FooterSection', footerSectionSchema);
const SocialLink = mongoose.model('SocialLink', socialLinkSchema);
const FooterSettings = mongoose.model('FooterSettings', footerSettingsSchema);

module.exports = { FooterSection, SocialLink, FooterSettings };
