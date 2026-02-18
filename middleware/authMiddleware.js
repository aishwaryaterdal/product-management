const jwt = require('jsonwebtoken');
const User = require('../models/userModel');

// Bypass authentication - simulate admin user
const protect = async (req, res, next) => {
    req.user = {
        _id: 'mock_admin_id',
        name: 'Admin User',
        email: 'admin@example.com',
        isAdmin: true,
    };
    next();
};

const admin = (req, res, next) => {
    if (req.user && req.user.isAdmin) {
        next();
    } else {
        res.status(401).json({ message: 'Not authorized as an admin' });
    }
};

module.exports = { protect, admin };
