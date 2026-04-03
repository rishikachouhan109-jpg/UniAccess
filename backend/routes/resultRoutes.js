const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Result = require('../models/Result');

// @route   GET api/results
// @desc    Get user results
router.get('/', auth, async (req, res) => {
    try {
        let results = await Result.find({ userId: req.user.id }).sort({ semester: 1 });
        
        // SAMPLE DATA FALLBACK
        if (results.length === 0) {
            console.log(`ℹ️ No results for ${req.user.id}, providing sample archives.`);
            results = [
                { 
                    semester: 'Semester 1', 
                    gpa: 8.5, 
                    subjects: [
                        { name: 'Mathematics', score: 88, credits: 4 },
                        { name: 'Physics', score: 82, credits: 4 },
                        { name: 'Programming', score: 90, credits: 3 }
                    ] 
                },
                { 
                    semester: 'Semester 2', 
                    gpa: 8.8, 
                    subjects: [
                        { name: 'Data Structures', score: 85, credits: 4 },
                        { name: 'Digital Logic', score: 87, credits: 3 },
                        { name: 'Ethics', score: 95, credits: 2 }
                    ] 
                }
            ];
        }
        
        res.json(results);
    } catch (err) {
        console.error("❌ Results Error:", err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
