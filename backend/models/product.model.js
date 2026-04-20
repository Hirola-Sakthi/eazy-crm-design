const mongoose = require('mongoose');
const slugify = require('slugify');

const productSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Product name is required'],
        trim: true,
        maxlength: [200, 'Name cannot exceed 200 characters']
    },
    slug: {
        type: String,
        unique: true,
        lowercase: true,
        index: true
    },
    description: {
        type: String,
        trim: true,
        maxlength: [2000, 'Description cannot exceed 2000 characters']
    },
    image: {
        type: String,
        default: ''
    },
    altText: {
        type: String,
        trim: true,
        default: ''
    },
    price: {
        type: Number,
        required: [true, 'Price is required'],
        min: [0, 'Price cannot be negative']
    },
    oldPrice: {
        type: Number,
        default: null
    },
    discount: {
        type: String,
        default: null
    },
    rating: {
        type: Number,
        min: 0,
        max: 5,
        default: null
    },
    category: {
        type: String,
        trim: true,
        default: 'General'
    },
    tags: [{
        type: String,
        trim: true
    }],
    stock: {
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
    },
    order: {
        type: Number,
        default: 0
    }
}, {
    timestamps: true
});

// Generate slug from name before saving
productSchema.pre('save', function(next) {
    if (this.isModified('name') && !this.slug) {
        this.slug = slugify(this.name, { lower: true, strict: true });
    }

    // Calculate discount percentage if oldPrice exists
    if (this.oldPrice && this.price && !this.discount) {
        const discountPercent = Math.round(((this.oldPrice - this.price) / this.oldPrice) * 100);
        this.discount = `${discountPercent}%`;
    }

    next();
});

// Indexes
productSchema.index({ name: 'text', description: 'text' });
productSchema.index({ category: 1, order: 1 });
productSchema.index({ isActive: 1, isFeatured: 1 });

module.exports = mongoose.model('Product', productSchema);
