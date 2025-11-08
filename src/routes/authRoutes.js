const express = require('express');
const router = express.Router();
const { registerStudent, loginUser, logoutUser } = require('../controllers/authController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware'); // Will create this next

// Public routes
router.post('/login', loginUser);
router.get('/logout', logoutUser); // Client-side token removal

// Admin-only registration route
router.post('/register', authenticateToken, authorizeRole('admin'), registerStudent);

module.exports = router;
