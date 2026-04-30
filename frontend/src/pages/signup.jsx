import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { UserPlus, Mail, Lock, User, ShieldCheck, ArrowRight } from 'lucide-react';
import './login.css'; 

const Signup = () => {
    const [formData, setFormData] = useState({ 
        name: '', 
        email: '', 
        password: '',
        role: 'student'
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    // Removed auto-redirect to ensure user sees signup page if they navigate here explicitly
    useEffect(() => {
        // Redirection removed as per user request to always see auth pages first
    }, []);

    const handleSignup = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            const res = await axios.post('http://127.0.0.1:5000/api/auth/register', formData);
            if (res.data) {
                navigate('/', { state: { message: "✅ Account Created! Please Login." } }); 
            }
        } catch (err) {
            setError(err.response?.data?.error || "Neural Link Failed: System rejection.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="login-box">
                <div className="auth-header">
                    <div className="auth-logo">
                        <UserPlus size={40} color="var(--neon-purple)" />
                    </div>
                    <h1>UniAccess <span>Signup</span></h1>
                    <p>Initialize your academic profile</p>
                </div>

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="error-msg"
                    >
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleSignup} autoComplete="on">
                    <div className="input-group">
                        <label><User size={14} style={{marginRight: '8px'}}/> Full Name</label>
                        <input 
                            type="text" 
                            placeholder="Agent Name" 
                            value={formData.name} 
                            onChange={(e) => setFormData({...formData, name: e.target.value})} 
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label><Mail size={14} style={{marginRight: '8px'}}/> Email Address</label>
                        <input 
                            type="email" 
                            placeholder="agent@uniaccess.edu" 
                            value={formData.email} 
                            onChange={(e) => setFormData({...formData, email: e.target.value})} 
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label><Lock size={14} style={{marginRight: '8px'}}/> Create Password</label>
                        <input 
                            type="password" 
                            placeholder="••••••••" 
                            value={formData.password} 
                            onChange={(e) => setFormData({...formData, password: e.target.value})} 
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label><ShieldCheck size={14} style={{marginRight: '8px'}}/> Registry Role</label>
                        <select 
                            value={formData.role} 
                            onChange={(e) => setFormData({...formData, role: e.target.value})}
                            style={{
                                background: 'rgba(255,255,255,0.05)',
                                color: '#fff',
                                border: '1px solid rgba(255,255,255,0.1)',
                                padding: '12px',
                                borderRadius: '8px',
                                width: '100%',
                                outline: 'none',
                                cursor: 'pointer'
                            }}
                        >
                            <option value="student" style={{background: '#1a1a2e'}}>Student</option>
                            <option value="faculty" style={{background: '#1a1a2e'}}>Faculty</option>
                            <option value="admin" style={{background: '#1a1a2e'}}>Admin</option>
                            <option value="warden" style={{background: '#1a1a2e'}}>Warden</option>
                        </select>
                    </div>

                    <button type="submit" className="login-btn" disabled={loading} style={{borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)'}}>
                        {loading ? (
                            <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                                <div className="spinner" style={{borderTopColor: 'var(--neon-purple)'}}></div> PROCESSING...
                            </span>
                        ) : (
                            <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                                <ArrowRight size={18} /> INITIALIZE ACCOUNT
                            </span>
                        )}
                    </button>
                </form>

                <p className="auth-footer">
                    Already registered? <Link to="/">Login here</Link>
                </p>
            </div>
        </div>
    );
};

export default Signup;