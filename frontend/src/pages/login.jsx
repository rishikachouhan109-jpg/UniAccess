import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Eye, EyeOff, LogIn, Mail, Lock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import './login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();
    const location = useLocation();

    // handle success messages from signup
    useEffect(() => {
        if (location.state?.message) {
            setSuccessMsg(location.state.message);
            window.history.replaceState({}, document.title);
        }
    }, [location]);

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
        setSuccessMsg('');
        setLoading(true);

        try {
            const res = await axios.post('http://127.0.0.1:5000/api/auth/login', { email, password });

            if (res.data.token) {
                localStorage.setItem("token", res.data.token);
                localStorage.setItem("userId", res.data.userId);
                localStorage.setItem("userName", res.data.name);
                localStorage.setItem("userRole", res.data.role);
                navigate('/dashboard');
            }
        } catch (err) {
            console.error("Login Error", err);
            setError(err.response?.data?.error || "Neural Link Failed: Invalid Credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="login-box">
                <div className="auth-header">
                    <div className="auth-logo">
                        <ShieldCheck size={40} color="var(--neon-cyan)" />
                    </div>
                    <h1>UniAccess <span>Login</span></h1>
                    <p>Authorize access to the academic matrix</p>
                </div>

                {successMsg && (
                    <motion.div 
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="success-msg"
                        style={{
                            background: 'rgba(0, 255, 157, 0.1)',
                            color: 'var(--neon-cyan)',
                            border: '1px solid var(--neon-cyan)',
                            padding: '12px',
                            borderRadius: '8px',
                            marginBottom: '20px',
                            fontSize: '0.9rem',
                            display: 'flex',
                            alignItems: 'center',
                            gap: '10px'
                        }}
                    >
                        <CheckCircle2 size={16} /> {successMsg}
                    </motion.div>
                )}

                {error && (
                    <motion.div 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="error-msg"
                    >
                        {error}
                    </motion.div>
                )}

                <form onSubmit={handleLogin} autoComplete="on">
                    <div className="input-group">
                        <label><Mail size={14} style={{marginRight: '8px'}}/> Email Address</label>
                        <input 
                            type="email" 
                            placeholder="agent@uniaccess.edu" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                        />
                    </div>

                    <div className="input-group">
                        <label><Lock size={14} style={{marginRight: '8px'}}/> Password</label>
                        <div className="password-input-wrapper" style={{position: 'relative'}}>
                            <input 
                                type={showPassword ? "text" : "password"} 
                                placeholder="••••••••" 
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required 
                                style={{paddingRight: '3.5rem'}}
                            />
                            <button 
                                type="button"
                                className="password-toggle"
                                onClick={() => setShowPassword(!showPassword)}
                                style={{
                                    position: 'absolute',
                                    right: '15px',
                                    top: '50%',
                                    transform: 'translateY(-50%)',
                                    background: 'transparent',
                                    border: 'none',
                                    color: 'rgba(255,255,255,0.4)',
                                    cursor: 'pointer'
                                }}
                            >
                                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                            </button>
                        </div>
                    </div>

                    <button type="submit" className="login-btn" disabled={loading}>
                        {loading ? (
                            <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                                <div className="spinner"></div> AUTHENTICATING...
                            </span>
                        ) : (
                            <span style={{display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '10px'}}>
                                <LogIn size={18} /> INITIALIZE LOGIN
                            </span>
                        )}
                    </button>
                </form>

                <p className="auth-footer">
                    New operative? <Link to="/signup">Request Access</Link>
                </p>
                <div style={{textAlign: 'center', marginTop: '1rem'}}>
                    <a href="#" onClick={(e) => { e.preventDefault(); alert("Neural override required: Please contact Admin to reset your access code."); }} style={{fontSize: '0.8rem', color: 'rgba(255,255,255,0.3)', textDecoration: 'none'}}>Lost access code?</a>
                </div>
            </div>
        </div>
    );
};

export default Login;