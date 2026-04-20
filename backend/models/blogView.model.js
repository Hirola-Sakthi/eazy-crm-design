const mongoose = require('mongoose');

const blogViewSchema = new mongoose.Schema({
    blog: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Blog',
        required: true,
        index: true
    },
    deviceToken: {
        type: String,
        required: true,
        index: true
    },
    ipAddress: {
        type: String
    },
    userAgent: {
        type: String
    },
    viewedAt: {
        type: Date,
        default: Date.now
    }
}, {
    timestamps: true
});

// Compound index for unique blog-device combination
blogViewSchema.index({ blog: 1, deviceToken: 1 }, { unique: true });

// Index for cleanup of old views (optional - for analytics)
blogViewSchema.index({ viewedAt: 1 }, { expireAfterSeconds: 31536000 }); // Expires after 1 year

module.exports = mongoose.model('BlogView', blogViewSchema);
