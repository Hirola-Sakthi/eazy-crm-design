const mongoose = require('mongoose');

const heroSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    subtitle: {
        type: String,
        trim: true,
        maxlength: [500, 'Subtitle cannot exceed 500 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    primaryButtonText: {
        type: String,
        default: 'Get Started'
    },
    primaryButtonLink: {
        type: String,
        default: '/sign-up'
    },
    secondaryButtonText: {
        type: String,
        default: ''
    },
    secondaryButtonLink: {
        type: String,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    backgroundImage: {
        type: String,
        default: ''
    },
    videoUrl: {
        type: String,
        default: ''
    },
    stats: [{
        label: { type: String },
        value: { type: String }
    }],
    page: {
        type: String,
        enum: ['home', 'about', 'pricing', 'features', 'contact', 'blog', 'shop'],
        default: 'home'
    },
    variant: {
        type: String,
        enum: ['default', 'centered', 'split', 'video', 'minimal'],
        default: 'default'
    },
    isActive: {
        type: Boolean,
        default: true
    },
    order: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Indexes
heroSchema.index({ page: 1, isActive: 1 });
heroSchema.index({ order: 1 });

module.exports = mongoose.model('Hero', heroSchema);
