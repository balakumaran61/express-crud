const User = require('../models/User');
const asyncHandler = require('express-async-handler');

// @desc    Get all students (Admin Only)
// @route   GET /api/students
// @access  Admin
const getStudents = asyncHandler(async (req, res) => {
    const students = await User.find({ role: 'student' }).select('-password');
    res.render('students/index', { students });
});

// @desc    Show add student form (Admin Only)
// @route   GET /students/add
// @access  Admin
const showAddStudentForm = (req, res) => {
    res.render('students/add');
};

// @desc    Add a new student (Admin Only)
// @route   POST /students
// @access  Admin
const addStudent = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const userExists = await User.findOne({ email });
    if (userExists) {
        req.flash('error', 'User already exists with that email.');
        return res.redirect('/students/add');
    }

    const student = await User.create({
        email,
        password,
        role: 'student',
    });

    if (student) {
        req.flash('success', 'Student added successfully!');
        res.redirect('/students');
    } else {
        req.flash('error', 'Invalid student data.');
        res.redirect('/students/add');
    }
});

// @desc    Show edit student form (Admin Only)
// @route   GET /students/edit/:id
// @access  Admin
const showEditStudentForm = asyncHandler(async (req, res) => {
    const student = await User.findById(req.params.id).select('-password');

    if (student && student.role === 'student') {
        res.render('students/edit', { student });
    } else {
        req.flash('error', 'Student not found.');
        res.redirect('/students');
    }
});

// @desc    Update a student by ID (Admin Only)
// @route   PUT /students/:id
// @access  Admin
const updateStudent = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    const student = await User.findById(req.params.id);

    if (student && student.role === 'student') {
        student.email = email || student.email;
        if (password) {
            student.password = password; // Pre-save hook will hash it
        }

        await student.save();
        req.flash('success', 'Student updated successfully!');
        res.redirect('/students');
    } else {
        req.flash('error', 'Student not found.');
        res.redirect('/students');
    }
});

// @desc    Delete a student by ID (Admin Only)
// @route   DELETE /students/:id
// @access  Admin
const deleteStudent = asyncHandler(async (req, res) => {
    const student = await User.findById(req.params.id);

    if (student && student.role === 'student') {
        await student.remove();
        req.flash('success', 'Student removed successfully!');
        res.redirect('/students');
    } else {
        req.flash('error', 'Student not found.');
        res.redirect('/students');
    }
});

module.exports = {
    getStudents,
    showAddStudentForm,
    addStudent,
    showEditStudentForm,
    updateStudent,
    deleteStudent,
};
