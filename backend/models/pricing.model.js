const mongoose = require('mongoose');

const pricingSchema = new mongoose.Schema({
    title: {
        type: String,
        required: [true, 'Title is required'],
        trim: true,
        maxlength: [100, 'Title cannot exceed 100 characters']
    },
    description: {
        type: String,
        trim: true,
        maxlength: [500, 'Description cannot exceed 500 characters']
    },
    price: {
        type: String,
        required: [true, 'Price is required'],
        trim: true
    },
    yearlyPrice: {
        type: String,
        trim: true,
        default: ''
    },
    currency: {
        type: String,
        default: 'INR'
    },
    priceInfo: {
        type: String,
        trim: true,
        default: ''
    },
    priceSuffix: {
        type: String,
        default: '/ mo'
    },
    features: [{
        type: String,
        trim: true
    }],
    buttonLabel: {
        type: String,
        default: 'Get started'
    },
    buttonLink: {
        type: String,
        default: '/sign-up'
    },
    icon: {
        type: String,
        default: ''
    },
    image: {
        type: String,
        default: ''
    },
    darkImage: {
        type: String,
        default: ''
    },
    isPopular: {
        type: Boolean,
        default: false
    },
    badge: {
        type: String,
        default: ''
    },
    offer: {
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
    planType: {
        type: String,
        enum: ['free', 'starter', 'basic', 'pro', 'business', 'enterprise', 'custom'],
        default: 'basic'
    }
}, {
    timestamps: true
});

// Indexes
pricingSchema.index({ order: 1 });
pricingSchema.index({ isActive: 1, isPopular: 1 });
pricingSchema.index({ planType: 1 });

module.exports = mongoose.model('Pricing', pricingSchema);
