const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { 
        type: String, 
        enum: ['student', 'faculty', 'admin', 'warden'], 
        default: 'student' 
    },
    department: { type: String },
    studentId: { type: String }, // For students
    facultyId: { type: String }, // For faculty
    chatHistory: [
        {
            prompt: String,
            response: String,
            date: { type: Date, default: Date.now }
        }
    ],
    createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('User', UserSchema);