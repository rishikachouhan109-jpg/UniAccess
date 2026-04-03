const express = require('express');
const router = express.Router();
const Notice = require('../models/Notice');
const authMiddleware = require('../middleware/auth');

// Get all notices
router.get('/', authMiddleware, async (req, res) => {
    try {
        const notices = await Notice.find().sort({ date: -1 });
        res.json(notices);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch notices' });
    }
});

// Create a notice (Admin only - simplified for now)
router.post('/', async (req, res) => {
    const { title, content, type } = req.body;
    try {
        const newNotice = new Notice({ title, content, type });
        const savedNotice = await newNotice.save();
        res.status(201).json(savedNotice);
    } catch (err) {
        res.status(500).json({ error: 'Failed to create notice' });
    }
});

module.exports = router;