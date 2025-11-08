const User = require('../models/User');
const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler'); // For handling async errors

// Generate JWT
const generateToken = (id, email, role) => {
    return jwt.sign({ id, email, role }, process.env.JWT_SECRET, {
        expiresIn: '1h', // Token expires in 1 hour
    });
};

// @desc    Register a new student (Admin Only)
// @route   POST /api/auth/register
// @access  Admin
const registerStudent = asyncHandler(async (req, res) => {
    const { email, password, role } = req.body;

    // Check if user already exists
    const userExists = await User.findOne({ email });
    if (userExists) {
        res.status(400);
        throw new Error('User already exists');
    }

    // Create new user
    const user = await User.create({
        email,
        password,
        role: role || 'student', // Default to student if not specified by admin
    });

    if (user) {
        const token = generateToken(user._id, user.email, user.role);
        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
            sameSite: 'strict', // Prevent CSRF attacks
            maxAge: 60 * 60 * 1000, // 1 hour
        });
        res.cookie('userRole', user.role, {
            httpOnly: false, // Accessible by client-side JS
            secure: false, // Explicitly set to false for development on http://localhost
            sameSite: 'strict',
            maxAge: 60 * 60 * 1000, // 1 hour
        });
        res.status(201).redirect('/books'); // Redirect to books page after successful registration
    } else {
        res.status(400);
        throw new Error('Invalid user data');
    }
});

// @desc    Auth user & get token
// @route   POST /api/auth/login
// @access  Public
const loginUser = asyncHandler(async (req, res) => {
    const { email, password } = req.body;

    // Check for user email
    const user = await User.findOne({ email });

    if (user && (await user.matchPassword(password))) {
        const token = generateToken(user._id, user.email, user.role);
        res.cookie('jwt', token, {
            httpOnly: true,
            secure: process.env.NODE_ENV !== 'development', // Use secure cookies in production
            sameSite: 'strict', // Prevent CSRF attacks
            maxAge: 60 * 60 * 1000, // 1 hour
        });
        res.cookie('userRole', user.role, {
            httpOnly: false, // Accessible by client-side JS
            secure: false, // Explicitly set to false for development on http://localhost
            sameSite: 'strict',
            maxAge: 60 * 60 * 1000, // 1 hour
        });
        res.redirect('/books'); // Redirect to books page after successful login
    } else {
        res.status(401);
        throw new Error('Invalid email or password');
    }
});

// @desc    Logout user (client-side token removal)
// @route   GET /api/auth/logout
// @access  Public
const logoutUser = (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0), // Expire the cookie immediately
    });
    res.cookie('userRole', '', {
        httpOnly: false,
        expires: new Date(0), // Expire the cookie immediately
    });
    res.redirect('/login'); // Redirect to login page after logout
};

module.exports = {
    registerStudent,
    loginUser,
    logoutUser,
};
