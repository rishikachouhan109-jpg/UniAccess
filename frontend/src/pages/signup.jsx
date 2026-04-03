import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './login.css'; 

const Signup = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '',
        role: 'student'
    });
    const [error, setError] = useState('');
    const navigate = useNavigate();

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await axios.post('http://127.0.0.1:5000/api/auth/register', formData);
            if (res.data) {
                alert("✅ Account Created! Now you can Login.");
                navigate('/'); 
            }
        } catch (err) {
            setError(err.response?.data?.error || "Signup failed! Try a different email.");
        }
    };

    return (
        <div className="auth-container">
            <div className="login-box">
                <div className="auth-header">
                    <h1>UniAccess <span>Signup</span></h1>
                    <p>Create your university profile</p>
                </div>
                {error && <div className="error-msg">{error}</div>}
                <form onSubmit={handleSignup}>
                    <div className="input-group">
                        <label>Full Name</label>
                        <input type="text" placeholder="Your Name" value={formData.name} onChange={(e) => setFormData({...formData, name: e.target.value})} required />
                    </div>
                    <div className="input-group">
                        <label>Email Address</label>
                        <input type="email" placeholder="Email" value={formData.email} onChange={(e) => setFormData({...formData, email: e.target.value})} required />
                    </div>
                    <div className="input-group">
                        <label>Password</label>
                        <input type="password" placeholder="Password" value={formData.password} onChange={(e) => setFormData({...formData, password: e.target.value})} required />
                    </div>
                    <div className="input-group">
                        <label>Register As</label>
                        <select value={formData.role} onChange={(e) => setFormData({...formData, role: e.target.value})}>
                            <option value="student">Student</option>
                            <option value="faculty">Faculty</option>
                            <option value="admin">Admin</option>
                            <option value="warden">Warden</option>
                        </select>
                    </div>
                    <button type="submit" className="login-btn">Create Account</button>
                </form>
                <p className="auth-footer">Already have an account? <Link to="/">Login here</Link></p>
            </div>
        </div>
    );
};

export default Signup;