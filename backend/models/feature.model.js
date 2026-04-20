const mongoose = require('mongoose');

const featureSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [200, 'Title cannot exceed 200 characters']
    },
    description: {
        type: String,
        required: [true, 'Description is required'],
        trim: true,
        maxlength: [1000, 'Description cannot exceed 1000 characters']
    },
    icon: {
        type: String,
        trim: true,
        default: ''
    },
    iconType: {
        type: String,
        enum: ['svg', 'image', 'class'],
        default: 'class'
    },
    lightIcon: {
        type: String,
        default: ''
    },
    darkIcon: {
        type: String,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    link: {
        text: { type: String, default: '' },
        href: { type: String, default: '' }
    },
    category: {
        type: String,
        trim: true,
        default: 'General'
    },
    step: {
        type: String,
        trim: true,
        default: ''
    },
    backgroundColor: {
        type: String,
        default: ''
    },
    order: {
        type: Number,
        default: 0
    },
    isActive: {
        type: Boolean,
        default: true
    },
    section: {
        type: String,
        enum: ['main', 'panel', 'grid', 'list', 'steps'],
        default: 'main'
    }
}, {
    timestamps: true
});

// Indexes
featureSchema.index({ order: 1 });
featureSchema.index({ category: 1, order: 1 });
featureSchema.index({ section: 1, order: 1 });
featureSchema.index({ isActive: 1 });

module.exports = mongoose.model('Feature', featureSchema);
