const express = require('express');
const router = express.Router();
const { getStudents, showAddStudentForm, addStudent, showEditStudentForm, updateStudent, deleteStudent } = require('../controllers/studentController');
const { authenticateToken, authorizeRole } = require('../middleware/authMiddleware');

// All student routes require authentication and admin role
router.get('/', authenticateToken, authorizeRole('admin'), getStudents); // List all students

router.get('/add', authenticateToken, authorizeRole('admin'), showAddStudentForm); // Show add student form
router.post('/', authenticateToken, authorizeRole('admin'), addStudent); // Add a new student

router.get('/edit/:id', authenticateToken, authorizeRole('admin'), showEditStudentForm); // Show edit student form
router.put('/:id', authenticateToken, authorizeRole('admin'), updateStudent); // Update a student

router.delete('/:id', authenticateToken, authorizeRole('admin'), deleteStudent); // Delete a student

module.exports = router;
