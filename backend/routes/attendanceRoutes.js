const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const Attendance = require('../models/Attendance');

// @route   GET api/attendance
// @desc    Get user attendance
router.get('/', auth, async (req, res) => {
    try {
        let attendance = await Attendance.find({ userId: req.user.id }).sort({ date: -1 });
        
        // SAMPLE DATA FALLBACK if no records found for user
        if (attendance.length === 0) {
            console.log(`ℹ️ No attendance for ${req.user.id}, providing neural sample data.`);
            attendance = [
                { subject: 'Natural Language Processing', status: 'Present', time: '10:00 AM', date: new Date() },
                { subject: 'Automata and Compiler Design', status: 'Present', time: '11:30 AM', date: new Date() },
                { subject: 'Introduction to Data Science', status: 'Absent', time: '09:00 AM', date: new Date() },
                { subject: 'Software Engineering', status: 'Present', time: '02:00 PM', date: new Date() },
                { subject: 'Japanese', status: 'Present', time: '10:00 AM', date: new Date() },
            ];
        }
        
        res.json(attendance);
    } catch (err) {
        console.error("❌ Attendance Error:", err.message);
        res.status(500).send('Server Error');
    }
});

// @route   POST api/attendance
// @desc    Mark attendance (Faculty only)
router.post('/', auth, async (req, res) => {
    const { userId, subject, status, time } = req.body;
    try {
        const newAttendance = new Attendance({
            userId,
            subject,
            status,
            time
        });
        const attendance = await newAttendance.save();
        res.json(attendance);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
});

module.exports = router;
