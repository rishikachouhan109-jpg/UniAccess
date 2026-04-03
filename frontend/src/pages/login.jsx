import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Link } from 'react-router-dom';
import './login.css';

const Login = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        setError('');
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
            setError(err.response?.data?.error || "Login failed! Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="auth-container">
            <div className="login-box">
                <div className="auth-header">
                    <h1>UniAccess <span>Login</span></h1>
                    <p>Enter your credentials to synchronize with Sensei AI</p>
                </div>

                {error && <div className="error-msg">{error}</div>}

                <form onSubmit={handleLogin} autoComplete="off">
                    <div className="input-group">
                        <label>Email Address</label>
                        <input 
                            type="email" 
                            placeholder="Email" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            required 
                            autoComplete="off"
                        />
                    </div>

                    <div className="input-group">
                        <label>Password</label>
                        <input 
                            type="password" 
                            placeholder="Password" 
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            required 
                            autoComplete="off"
                        />
                    </div>

                    <button type="submit" className="login-btn" disabled={loading}>
                        {loading ? "Authenticating..." : "Login to System"}
                    </button>
                </form>

                <p className="auth-footer">
                    New student? <Link to="/signup">Create an Account</Link>
                </p>
            </div>
        </div>
    );
};

export default Login;