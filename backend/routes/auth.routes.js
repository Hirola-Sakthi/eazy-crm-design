const express = require('express');
const router = express.Router();
const {
    loginAdmin,
    logoutAdmin,
    getCurrentAdmin,
    verifyToken
} = require('../controller/auth.controller');
const { protect } = require('../utils/authMiddleware');

// Public routes
router.post('/login', loginAdmin);

// Protected routes
router.post('/logout', protect, logoutAdmin);
router.get('/me', protect, getCurrentAdmin);
router.get('/verify', protect, verifyToken);

module.exports = router;
