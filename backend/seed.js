const mongoose = require('mongoose');
const bcrypt = require('bcryptjs');
const Notice = require('./models/Notice');
const Request = require('./models/Request');
const User = require('./models/user');
const Attendance = require('./models/Attendance');
const Result = require('./models/Result');
const Assignment = require('./models/Assignment');
require('dotenv').config();

const seedData = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/uniaccess_db');
        console.log("✅ Seed: DB CONNECTED");

        // 1. CLEAN EXISTING DATA
        await Notice.deleteMany();
        await Request.deleteMany();
        await User.deleteMany();
        await Attendance.deleteMany();
        await Result.deleteMany();
        await Assignment.deleteMany();
        console.log("🧹 DB CLEANED");

        // 2. HASH PASSWORD
        const salt = await bcrypt.genSalt(10);
        const studentPassword = await bcrypt.hash("password123", salt);
        const generalPassword = await bcrypt.hash("password123", salt);

        // 3. SEED USERS
        const users = [
            { 
                _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d1"),
                name: "Rishika Chouhan", 
                email: "rishika19@gmail.com", 
                password: studentPassword, 
                role: "student",
                studentId: "STU001",
                department: "AIML"
            },
            { 
                _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d5"),
                name: "Rishika Admin", 
                email: "rishikachouhan109@gmail.com", 
                password: generalPassword, 
                role: "admin"
            },
            { 
                _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d2"),
                name: "Ms Megha Chokhada", 
                email: "megha.c@uniaccess.edu", 
                password: generalPassword,
                role: "faculty",
                facultyId: "FAC001",
                department: "Computer Science"
            },
            { 
                _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d3"),
                name: "Warden Smith", 
                email: "warden@uni.com", 
                password: generalPassword,
                role: "warden"
            },
            { 
                _id: new mongoose.Types.ObjectId("65f1a2b3c4d5e6f7a8b9c0d4"),
                name: "Admin Master", 
                email: "admin@uni.com", 
                password: generalPassword,
                role: "admin"
            }
        ];
        await User.insertMany(users);
        console.log("👤 Users Seeded");

        // 4. SEED ATTENDANCE
        const attendance = [
            { userId: users[0]._id, subject: 'Natural Language Processing', status: 'Present', time: '10:00 AM', date: new Date('2026-04-01') },
            { userId: users[0]._id, subject: 'Software Engineering', status: 'Present', time: '11:30 AM', date: new Date('2026-04-01') },
            { userId: users[0]._id, subject: 'Introduction to Data Science', status: 'Absent', time: '09:00 AM', date: new Date('2026-04-02') },
            { userId: users[0]._id, subject: 'Automata and Compiler Design', status: 'Present', time: '02:00 PM', date: new Date('2026-04-02') },
            { userId: users[0]._id, subject: 'Japanese', status: 'Present', time: '10:00 AM', date: new Date('2026-04-03') },
        ];
        await Attendance.insertMany(attendance);
        console.log("📅 Attendance Seeded");

        // 5. SEED RESULTS
        const results = [
            { 
                userId: users[0]._id, 
                semester: 'Semester 1', 
                gpa: 8.5, 
                subjects: [
                    { name: 'Natural Language Processing', score: 88, credits: 4 },
                    { name: 'Automata and Compiler Design', score: 82, credits: 4 },
                    { name: 'Introduction to Data Science', score: 90, credits: 3 }
                ] 
            },
            { 
                userId: users[0]._id, 
                semester: 'Semester 2', 
                gpa: 8.8, 
                subjects: [
                    { name: 'Software Engineering', score: 85, credits: 4 },
                    { name: 'Japanese', score: 87, credits: 3 },
                    { name: 'Scientific Aptitude', score: 95, credits: 2 }
                ] 
            }
        ];
        await Result.insertMany(results);
        console.log("🏆 Results Seeded");

        // 6. SEED ASSIGNMENTS
        const assignments = [
            { 
                title: "NLP Text Analysis Project", 
                description: "Build a sentiment analysis tool using Python.", 
                subject: "Natural Language Processing", 
                dueDate: new Date('2026-04-15'), 
                facultyId: users[1]._id 
            },
            { 
                title: "Compiler Optimization Lab", 
                description: "Implement code optimization techniques.", 
                subject: "Automata and Compiler Design", 
                dueDate: new Date('2026-04-20'), 
                facultyId: users[1]._id 
            }
        ];
        await Assignment.insertMany(assignments);
        console.log("📝 Assignments Seeded");

        // 7. SEED NOTICES
        const notices = [
            { title: "Mid-Sem Schedule Released", content: "Examinations start April 15.", type: "urgent", author: "Exam Cell" },
            { title: "NLP & Data Science Workshop", content: "Register by April 5.", type: "event", author: "Admin" }
        ];
        await Notice.insertMany(notices);
        console.log("📢 Notices Seeded");

        console.log("✅ DATABASE SEEDING COMPLETE");
        process.exit(0);
    } catch (err) {
        console.error("❌ Seed Fail:", err);
        process.exit(1);
    }
};

seedData();
