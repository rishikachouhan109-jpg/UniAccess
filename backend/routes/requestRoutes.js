const express = require('express');
const router = express.Router();
const Request = require('../models/Request');
const jwt = require('jsonwebtoken');
const authMiddleware = require('../middleware/auth');

// Create a new request
router.post('/', authMiddleware, async (req, res) => {
    console.log("📥 Mission Deployment Request:", req.body);
    const { type, title, description, metadata, files } = req.body;
    try {
        const newRequest = new Request({
            userId: req.user.id,
            type,
            title,
            description,
            metadata,
            files,
            history: [{ action: 'Created', user: req.user.id, comment: 'Request submitted' }]
        });
        const savedRequest = await newRequest.save();
        console.log("✅ Mission Saved:", savedRequest._id);
        res.status(201).json(savedRequest);
    } catch (err) {
        console.error("❌ Mission Error:", err);
        res.status(500).json({ error: 'Failed to create request', details: err.message });
    }
});

// Get all requests for a user
router.get('/my-requests', authMiddleware, async (req, res) => {
    try {
        let requests = await Request.find({ userId: req.user.id })
            .populate('userId', 'name email role')
            .sort({ createdAt: -1 });
        
        // SAMPLE DATA FALLBACK
        if (requests.length === 0) {
            console.log(`ℹ️ No missions for ${req.user.id}, providing sample logs.`);
            requests = [
                { 
                    _id: 'sampleReq1',
                    type: 'gate', 
                    title: 'Weekend Outing', 
                    description: 'Going to the city for shopping.', 
                    status: 'approved',
                    createdAt: new Date()
                },
                { 
                    _id: 'sampleReq2',
                    type: 'document', 
                    title: 'ID Card Reissue', 
                    description: 'Lost my original card during tech fest.', 
                    status: 'pending',
                    createdAt: new Date()
                }
            ];
        }
        
        res.json(requests);
    } catch (err) {
        console.error("❌ Fetch My Requests Error:", err);
        res.status(500).json({ error: 'Failed to fetch requests' });
    }
});

// Get all requests (Admin/Faculty only)
router.get('/', authMiddleware, async (req, res) => {
    if (req.user.role === 'student') return res.status(403).json({ msg: 'Forbidden' });
    try {
        const requests = await Request.find()
            .populate('userId', 'name email role')
            .sort({ createdAt: -1 });
        res.json(requests);
    } catch (err) {
        console.error("❌ Fetch All Requests Error:", err);
        res.status(500).json({ error: 'Failed to fetch requests' });
    }
});

// Get all pending requests for faculty/admin/warden
router.get('/pending', authMiddleware, async (req, res) => {
    if (req.user.role === 'student') return res.status(403).json({ msg: 'Forbidden' });
    try {
        const requests = await Request.find({ status: 'pending' }).populate('userId', 'name email role');
        res.json(requests);
    } catch (err) {
        res.status(500).json({ error: 'Failed to fetch pending requests' });
    }
});

// Update request status (Approve/Reject)
router.patch('/:id/status', authMiddleware, async (req, res) => {
    if (req.user.role === 'student') return res.status(403).json({ msg: 'Forbidden' });
    const { status, comment } = req.body;
    try {
        const request = await Request.findById(req.params.id);
        if (!request) return res.status(404).json({ msg: 'Request not found' });

        request.status = status;
        request.approvals.push({
            role: req.user.role,
            approverId: req.user.id,
            status,
            comment
        });
        request.history.push({
            action: status.charAt(0).toUpperCase() + status.slice(1),
            user: req.user.id,
            comment
        });

        if (status === 'approved' || status === 'rejected') {
            request.sla.completedAt = Date.now();
        }

        const updatedRequest = await request.save();
        res.json(updatedRequest);
    } catch (err) {
        res.status(500).json({ error: 'Failed to update request status' });
    }
});

module.exports = router;