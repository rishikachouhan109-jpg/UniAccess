import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Calendar, BookOpen, Clock, FileText, ChevronLeft, LayoutDashboard, Send, Cpu, Bell, LogOut, UserCheck, Book, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Exams = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [exams] = useState([
        { subject: 'Natural Language Processing', date: '2026-04-15', time: '10:00 AM', room: 'LHC-201', type: 'Mid-Sem' },
        { subject: 'Automata and Compiler Design', date: '2026-04-18', time: '02:00 PM', room: 'LHC-305', type: 'Mid-Sem' },
        { subject: 'Introduction to Data Science', date: '2026-04-20', time: '10:00 AM', room: 'LHC-101', type: 'Mid-Sem' },
        { subject: 'Software Engineering', date: '2026-04-22', time: '02:00 PM', room: 'LHC-202', type: 'Mid-Sem' },
        { subject: 'Japanese', date: '2026-04-25', time: '10:00 AM', room: 'LHC-303', type: 'Mid-Sem' },
    ]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">EXAM <span className="neon-text">SCHEDULE</span></h1>
                    <p>Track your assessment schedule and upcoming missions.</p>
                </header>

                <div className="stats-row" style={{marginTop: '3rem'}}>
                    <div className="info-box">
                        <p>UPCOMING EXAMS</p>
                        <h2 className="big-text">5</h2>
                    </div>
                    <div className="info-box" style={{borderTopColor: 'var(--neon-pink)'}}>
                        <p>DAYS TO FIRST EXAM</p>
                        <h2 className="big-text" style={{background: 'linear-gradient(to bottom, #fff, var(--neon-pink))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>18</h2>
                    </div>
                </div>

                <div className="info-box wide aesthetic-card">
                    <h3 className="glow-label">EXAMINATION SCHEDULE</h3>
                    <div className="request-list">
                        {exams.map((exam, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: idx * 0.1 }}
                                className="request-item"
                                style={{ borderLeftColor: idx % 2 === 0 ? 'var(--neon-cyan)' : 'var(--neon-purple)' }}
                            >
                                <div className="req-info">
                                    <span className="req-type" style={{ background: idx % 2 === 0 ? 'var(--neon-cyan)' : 'var(--neon-purple)', color: '#000' }}>{exam.type}</span>
                                    <h4 className="req-title" style={{ fontSize: '1.4rem' }}>{exam.subject}</h4>
                                    <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', color: 'var(--text-silver)' }}>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Calendar size={16} color="var(--neon-cyan)" /> {exam.date}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Clock size={16} color="var(--neon-purple)" /> {exam.time}</span>
                                        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><BookOpen size={16} color="var(--neon-pink)" /> {exam.room}</span>
                                    </div>
                                </div>
                                <button 
                                    className="status-pill approved" 
                                    style={{ cursor: 'pointer' }}
                                    onClick={() => navigate('/syllabus')}
                                >
                                    VIEW SYLLABUS
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>

                <div className="dashboard-grid">
                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-yellow)' }}>
                        <h4>EXAM GUIDELINES</h4>
                        <p>Read the official rules and regulations for examinations.</p>
                        <span className="role-badge" style={{ borderColor: 'var(--neon-yellow)', color: 'var(--neon-yellow)', background: 'transparent', cursor: 'pointer' }}>DOWNLOAD PDF</span>
                    </div>
                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-cyan)' }}>
                        <h4>ADMIT CARD</h4>
                        <p>Download your hall ticket for the upcoming exams.</p>
                        <span className="role-badge" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)', background: 'transparent', cursor: 'pointer' }}>GENERATE CARD</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Exams;