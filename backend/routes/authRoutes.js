const express = require('express');
const router = express.Router();
const authController = require('../controller/authController');

// Ye rasta banyega: POST http://localhost:5000/api/auth/register
router.post('/register', authController.register);

// Ye rasta banyega: POST http://localhost:5000/api/auth/login
router.post('/login', authController.login);

// Ye rasta banyega: GET http://localhost:5000/api/auth/user
// Ensure karein ki authController mein 'getUser' function hai ya logic wahi likha hai
const User = require('../models/user');
const jwt = require('jsonwebtoken');

// Inline Middleware for Testing
const authMiddleware = (req, res, next) => {
    const token = req.header('x-auth-token');
    if (!token) return res.status(401).json({ msg: 'No token, denied' });
    try {
        const decoded = jwt.verify(token, process.env.JWT_SECRET || 'secretkey123');
        req.user = decoded;
        next();
    } catch (e) {
        res.status(400).json({ msg: 'Token invalid' });
    }
};

router.get('/user', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('-password');
        res.json(user);
    } catch (err) {
        res.status(500).send('Server Error');
    }
});

module.exports = router;