const mongoose = require('mongoose');

const NoticeSchema = new mongoose.Schema({
    title: { type: String, required: true },
    content: { type: String, required: true },
    type: { type: String, enum: ['academic', 'event', 'urgent'], default: 'academic' },
    author: { type: String, default: 'Admin' },
    date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Notice', NoticeSchema);