import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Star, Send, ChevronLeft, LayoutDashboard, UserCheck, Book, Calendar, Trophy, CreditCard, Cpu, Bell, LogOut } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Feedback = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [faculty, setFaculty] = useState([]);
    const [selectedFaculty, setSelectedFaculty] = useState(null);
    const [rating, setStarRating] = useState(0);
    const [comment, setComment] = useState('');
    const [pastFeedback, setPastFeedback] = useState([
        { id: 101, faculty: 'Ms Megha Chokhada', rating: 5, comment: 'Excellent teaching style, very clear concepts.', date: '2026-03-15' },
        { id: 102, faculty: 'Ms Yogita Barse', rating: 4, comment: 'Good practical examples, but pace is a bit fast.', date: '2026-03-20' },
        { id: 103, faculty: 'Ms Pratibha Singh Tomar', rating: 5, comment: 'Very helpful during lab sessions.', date: '2026-03-25' },
    ]);

    useEffect(() => {
        // Mocking faculty data fetch
        setFaculty([
            { id: 1, name: 'Ms Megha Chokhada', subject: 'Natural Language Processing', dept: 'CS' },
            { id: 2, name: 'Ms Yogita Barse', subject: 'Automata and Compiler Design', dept: 'CS' },
            { id: 3, name: 'Ms Pratibha Singh Tomar', subject: 'Introduction to Data Science', dept: 'IT' },
            { id: 4, name: 'Mr Nayan Kumar Yadav', subject: 'Software Engineering', dept: 'CS' },
        ]);
    }, []);

    const handleSubmit = (e) => {
        e.preventDefault();
        const newEntry = {
            id: Date.now(),
            faculty: selectedFaculty.name,
            rating,
            comment,
            date: new Date().toISOString().split('T')[0]
        };
        setPastFeedback([newEntry, ...pastFeedback]);
        alert(`✅ Feedback submitted for ${selectedFaculty.name}!`);
        setSelectedFaculty(null);
        setStarRating(0);
        setComment('');
    };

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">FACULTY <span className="neon-text">FEEDBACK</span></h1>
                    <p>Provide constructive input to improve the learning experience.</p>
                </header>

                {!selectedFaculty ? (
                    <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
                        {faculty.map((f) => (
                            <motion.div 
                                key={f.id}
                                whileHover={{ scale: 1.05 }}
                                className="feature-card aesthetic-card"
                                onClick={() => setSelectedFaculty(f)}
                                style={{ borderTop: `3px solid ${f.dept === 'CS' ? 'var(--neon-purple)' : 'var(--neon-cyan)'}` }}
                            >
                                <h4 style={{ color: '#fff' }}>{f.name}</h4>
                                <p style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>{f.subject}</p>
                                <p style={{ fontSize: '0.8rem', opacity: 0.7 }}>Dept: {f.dept}</p>
                                <button className="role-badge" style={{ marginTop: '1rem', background: 'transparent', borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)' }}>Give Feedback</button>
                            </motion.div>
                        ))}
                    </div>
                ) : (
                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="info-box wide aesthetic-card" 
                        style={{ marginTop: '3rem' }}
                    >
                        <h3 className="glow-label">Feedback for {selectedFaculty.name}</h3>
                        <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '2rem', marginTop: '2rem' }}>
                            <div className="form-group">
                                <label className="glow-label">Rating</label>
                                <div style={{ display: 'flex', gap: '1rem' }}>
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star 
                                            key={s} 
                                            size={32} 
                                            fill={s <= rating ? 'var(--neon-yellow)' : 'transparent'} 
                                            stroke={s <= rating ? 'var(--neon-yellow)' : 'var(--text-silver)'}
                                            onClick={() => setStarRating(s)}
                                            style={{ cursor: 'pointer', filter: s <= rating ? 'drop-shadow(0 0 10px var(--neon-yellow))' : 'none' }}
                                        />
                                    ))}
                                </div>
                            </div>

                            <div className="form-group">
                                <label className="glow-label">Detailed Comments</label>
                                <textarea 
                                    className="aesthetic-input"
                                    placeholder="Tell us about your experience with the faculty..."
                                    value={comment}
                                    onChange={(e) => setComment(e.target.value)}
                                    required
                                    style={{ minHeight: '150px' }}
                                />
                            </div>

                            <div style={{ display: 'flex', gap: '1.5rem' }}>
                                <button type="submit" className="glow-submit-btn" style={{ flex: 1 }}>Deploy Feedback</button>
                                <button type="button" className="nav-btn" onClick={() => setSelectedFaculty(null)} style={{ flex: 0.3, border: '1px solid var(--neon-pink)', color: 'var(--neon-pink)', textAlign: 'center', justifyContent: 'center' }}>Cancel</button>
                            </div>
                        </form>
                    </motion.div>
                )}

                <div className="info-box wide aesthetic-card" style={{ marginTop: '4rem', padding: '2rem' }}>
                    <h3 className="glow-label" style={{ fontSize: '1.4rem', marginBottom: '2rem' }}>Feedback Mission Logs</h3>
                    <div className="feedback-list" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                        {pastFeedback.map((fb) => (
                            <motion.div 
                                key={fb.id}
                                initial={{ opacity: 0, x: -10 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="request-item"
                                style={{ 
                                    borderLeft: `3px solid var(--neon-cyan)`,
                                    padding: '1.5rem',
                                    background: 'rgba(255, 255, 255, 0.02)',
                                    borderRadius: '4px'
                                }}
                            >
                                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.8rem' }}>
                                    <span style={{ color: 'var(--neon-cyan)', fontWeight: 'bold', fontSize: '0.9rem', fontFamily: 'Orbitron' }}>{fb.faculty.toUpperCase()}</span>
                                    <span style={{ color: 'rgba(255, 255, 255, 0.4)', fontSize: '0.75rem' }}>{fb.date}</span>
                                </div>
                                <div style={{ display: 'flex', gap: '0.4rem', marginBottom: '0.8rem' }}>
                                    {[1, 2, 3, 4, 5].map((s) => (
                                        <Star key={s} size={14} fill={s <= fb.rating ? 'var(--neon-yellow)' : 'transparent'} stroke={s <= fb.rating ? 'var(--neon-yellow)' : 'rgba(255,255,255,0.2)'} />
                                    ))}
                                </div>
                                <p style={{ color: 'rgba(255, 255, 255, 0.6)', fontSize: '0.9rem', lineHeight: '1.5' }}>{fb.comment}</p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Feedback;