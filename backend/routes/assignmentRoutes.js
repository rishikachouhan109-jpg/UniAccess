const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Assignment = require('../models/Assignment');

// @route   GET api/assignments
// @desc    Get all assignments
router.get('/', auth, async (req, res) => {
    try {
        let assignments = await Assignment.find().populate('facultyId', 'name').sort({ dueDate: 1 });
        
        // SAMPLE DATA FALLBACK
        if (assignments.length === 0) {
            console.log("ℹ️ No assignments in DB, providing global mission list.");
            assignments = [
                { 
                    _id: 'sample1',
                    title: "Neural Network Implementation", 
                    description: "Implement a backpropagation algorithm from scratch.", 
                    subject: "AI", 
                    dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), 
                    facultyId: { name: "Dr. Turing" }
                },
                { 
                    _id: 'sample2',
                    title: "Memory Management Simulation", 
                    description: "Simulate paging and segmentation in C++.", 
                    subject: "OS", 
                    dueDate: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), 
                    facultyId: { name: "Dr. Turing" }
                }
            ];
        }
        
        res.json(assignments);
    } catch (err) {
        console.error("❌ Assignments Error:", err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
