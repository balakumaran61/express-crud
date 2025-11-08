const jwt = require('jsonwebtoken');
const asyncHandler = require('express-async-handler');
const User = require('../models/User');

// Middleware to protect routes
const authenticateToken = asyncHandler(async (req, res, next) => {
    // Define public paths that do not require authentication
    const publicPaths = [
        '/login',
        '/auth/login', // Although consolidated, keep for robustness
        '/register',
        '/auth/register', // Although consolidated, keep for robustness
        '/auth/logout',
        '/' // The root redirect to login
    ];

    // If the current path is a public path, skip authentication
    if (publicPaths.includes(req.path)) {
        return next();
    }

    let token;

    token = req.cookies.jwt;

    if (token) {
        try {
            // Verify token
            const decoded = jwt.verify(token, process.env.JWT_SECRET);

            // Attach user from the token payload to the request
            req.user = {
                id: decoded.id,
                email: decoded.email,
                role: decoded.role
            };

            next();
        } catch (error) {
            console.error(error);
            res.status(401);
            throw new Error('Not authorized, token failed');
        }
    } else {
        // If no token and not a public path, redirect to login
        res.redirect('/login');
    }
});

// Middleware to authorize roles
const authorizeRole = (role) => {
    return (req, res, next) => {
        if (!req.user || req.user.role !== role) {
            res.status(403);
            throw new Error(`Not authorized as ${role}`);
        }
        next();
    };
};

module.exports = {
    authenticateToken,
    authorizeRole,
};
