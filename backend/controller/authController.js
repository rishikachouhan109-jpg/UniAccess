const User = require('../models/user');
const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

const register = async (req, res) => {
    console.log("📝 Registration attempt:", req.body);
    const { name, email, password, role, department, studentId, facultyId } = req.body;
    try {
        // Check if user already exists (case-insensitive)
        let user = await User.findOne({ email: email.toLowerCase() });
        if (user) {
            console.log("❌ User already exists:", email);
            return res.status(400).json({ error: "User already exists!" });
        }

        // Hash password
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);

        const newUser = new User({ 
            name, 
            email: email.toLowerCase(), 
            password: hashedPassword, 
            role: role || 'student', 
            department, 
            studentId, 
            facultyId 
        });
        await newUser.save();
        console.log("✅ User registered successfully");
        res.status(201).json({ message: "User created!" });
    } catch (err) {
        console.error("❌ Registration error:", err);
        res.status(500).json({ error: "Server Error during registration" });
    }
};

const login = async (req, res) => {
    const { email, password } = req.body;
    console.log("🔑 Login attempt:", email);
    try {
        // Find user with case-insensitive email
        const user = await User.findOne({ email: email.toLowerCase() });

        if (!user) {
            console.log("❌ User not found:", email);
            return res.status(401).json({ error: "Invalid Email or Password!" });
        }

        // Compare password
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) {
            console.log("❌ Password mismatch for:", email);
            return res.status(401).json({ error: "Invalid Email or Password!" });
        }

        console.log("✅ Login success for:", email);
        const token = jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET || 'secretkey123', { expiresIn: '1d' });
        return res.json({ 
            message: "Login success!", 
            token, 
            userId: user._id, 
            name: user.name, 
            role: user.role 
        });
    } catch (err) {
        console.error("❌ Login error:", err);
        res.status(500).json({ error: "Server Error" });
    }
};

module.exports = { register, login };