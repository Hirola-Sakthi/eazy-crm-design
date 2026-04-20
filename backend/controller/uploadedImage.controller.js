const UploadedImage = require('../models/uploadedImage.model');
const cloudinary = require('cloudinary').v2;

// Get all uploaded images
exports.getAllImages = async (req, res) => {
  try {
    const { folder, tags, page = 1, limit = 50 } = req.query;
    const query = {};

    if (folder) query.folder = folder;
    if (tags) query.tags = { $in: tags.split(',') };

    const skip = (parseInt(page) - 1) * parseInt(limit);

    const images = await UploadedImage.find(query)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(parseInt(limit));

    const total = await UploadedImage.countDocuments(query);

    res.status(200).json({
      success: true,
      data: images,
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get image by ID
exports.getImageById = async (req, res) => {
  try {
    const image = await UploadedImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    res.status(200).json({
      success: true,
      data: image
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Save uploaded image to database
exports.saveImageRecord = async (imageData) => {
  try {
    const image = await UploadedImage.create(imageData);
    return image;
  } catch (error) {
    console.error('Error saving image record:', error);
    throw error;
  }
};

// Update image metadata
exports.updateImageMetadata = async (req, res) => {
  try {
    const { tags, description, fileName } = req.body;

    const image = await UploadedImage.findByIdAndUpdate(
      req.params.id,
      { tags, description, fileName },
      { new: true, runValidators: true }
    );

    if (!image) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    res.status(200).json({
      success: true,
      data: image
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      error: error.message
    });
  }
};

// Delete image
exports.deleteImage = async (req, res) => {
  try {
    const image = await UploadedImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    // Delete from Cloudinary
    await cloudinary.uploader.destroy(image.publicId);

    // Delete from database
    await UploadedImage.findByIdAndDelete(req.params.id);

    res.status(200).json({
      success: true,
      message: 'Image deleted successfully'
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Increment image usage
exports.incrementImageUsage = async (req, res) => {
  try {
    const image = await UploadedImage.findById(req.params.id);

    if (!image) {
      return res.status(404).json({
        success: false,
        error: 'Image not found'
      });
    }

    await image.incrementUsage();

    res.status(200).json({
      success: true,
      data: image
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};

// Get image statistics
exports.getImageStats = async (req, res) => {
  try {
    const totalImages = await UploadedImage.countDocuments();
    const totalSize = await UploadedImage.aggregate([
      { $group: { _id: null, totalSize: { $sum: '$size' } } }
    ]);

    const mostUsed = await UploadedImage.find()
      .sort({ usageCount: -1 })
      .limit(10);

    const recentlyUploaded = await UploadedImage.find()
      .sort({ createdAt: -1 })
      .limit(10);

    res.status(200).json({
      success: true,
      data: {
        totalImages,
        totalSize: totalSize[0]?.totalSize || 0,
        mostUsed,
        recentlyUploaded
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      error: error.message
    });
  }
};
