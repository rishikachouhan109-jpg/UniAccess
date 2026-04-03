const mongoose = require('mongoose');

const ResultSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    semester: { type: String, required: true },
    gpa: { type: Number, required: true },
    subjects: [{
        name: { type: String, required: true },
        score: { type: Number, required: true },
        credits: { type: Number, required: true }
    }],
    datePublished: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Result', ResultSchema);
