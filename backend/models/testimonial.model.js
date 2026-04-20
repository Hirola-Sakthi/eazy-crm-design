const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required'],
        trim: true,
        maxlength: [100, 'Name cannot exceed 100 characters']
    },
    position: {
        type: String,
        trim: true,
        maxlength: [150, 'Position cannot exceed 150 characters']
    },
    company: {
        type: String,
        trim: true,
        maxlength: [100, 'Company cannot exceed 100 characters']
    },
    quote: {
        type: String,
        required: [true, 'Quote/testimonial is required'],
        trim: true,
        maxlength: [1000, 'Quote cannot exceed 1000 characters']
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
        default: 5
    },
    avatarImage: {
        type: String,
        default: ''
    },
    brandImage: {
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
    isFeatured: {
        type: Boolean,
        default: false
    }
}, {
    timestamps: true
});

// Indexes
testimonialSchema.index({ order: 1 });
testimonialSchema.index({ isActive: 1, isFeatured: 1 });

module.exports = mongoose.model('Testimonial', testimonialSchema);