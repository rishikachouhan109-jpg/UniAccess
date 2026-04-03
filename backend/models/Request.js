const mongoose = require('mongoose');

const RequestSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    type: { 
        type: String, 
        enum: ['gate', 'internship', 'project', 'event', 'duty_leave', 'document'], 
        required: true 
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    status: { 
        type: String, 
        enum: ['pending', 'approved', 'rejected', 'in_review'], 
        default: 'pending' 
    },
    files: [{ type: String }], // URLs to uploaded documents
    approvals: [
        {
            role: String,
            approverId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
            status: String,
            comment: String,
            date: { type: Date, default: Date.now }
        }
    ],
    history: [
        {
            action: String,
            user: String,
            date: { type: Date, default: Date.now },
            comment: String
        }
    ],
    sla: {
        deadline: { type: Date },
        completedAt: { type: Date }
    },
    metadata: { type: Map, of: String }, // For type-specific data (e.g., gate out time, internship duration)
    createdAt: { type: Date, default: Date.now },
    updatedAt: { type: Date, default: Date.now }
});

RequestSchema.pre('save', function() {
    this.updatedAt = Date.now();
});

module.exports = mongoose.model('Request', RequestSchema);