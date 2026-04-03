const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();
app.use(cors({
    origin: "*",
    methods: ["GET", "POST", "PATCH", "DELETE"],
    allowedHeaders: ["Content-Type", "x-auth-token"]
}));
app.use(express.json());

// REQUEST LOGGING
app.use((req, res, next) => {
    console.log(`📡 ${req.method} ${req.url}`);
    next();
});

// DATABASE CONNECTION
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/uniaccess_db')
    .then(() => console.log("✅ DB CONNECTED"))
    .catch(err => console.log("❌ DB FAIL", err));

// ROUTES
const authRoutes = require('./routes/authRoutes');
const requestRoutes = require('./routes/requestRoutes');
const noticeRoutes = require('./routes/noticeRoutes');
const aiRoutes = require('./routes/aiRoutes');
const attendanceRoutes = require('./routes/attendanceRoutes');
const resultRoutes = require('./routes/resultRoutes');
const assignmentRoutes = require('./routes/assignmentRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/notices', noticeRoutes);
app.use('/api/ai', aiRoutes);
app.use('/api/attendance', attendanceRoutes);
app.use('/api/results', resultRoutes);
app.use('/api/assignments', assignmentRoutes);

app.get('/test-user', async (req, res) => {
    res.send("<h1>🔥 SERVER IS WORKING!</h1><p>Agar ye dikh raha hai toh server sahi hai.</p>");
});

app.listen(5000, "0.0.0.0", () => {
    console.log("🚀 Server running on http://localhost:5000");
    console.log("✅ DB CONNECTED & NEURAL LINK READY");
});