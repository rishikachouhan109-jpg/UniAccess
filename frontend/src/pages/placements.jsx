import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Briefcase, ChevronLeft, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, ExternalLink, UserCheck, Book, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Placements = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [opportunities] = useState([
        { company: 'Google', role: 'AI Resident', package: '45 LPA', eligibility: '9.0+ CGPA', date: '2026-05-10', color: 'var(--neon-cyan)' },
        { company: 'Microsoft', role: 'Software Engineer', package: '42 LPA', eligibility: '8.5+ CGPA', date: '2026-05-15', color: 'var(--neon-purple)' },
        { company: 'NVIDIA', role: 'Deep Learning Engineer', package: '50 LPA', eligibility: '9.2+ CGPA', date: '2026-06-01', color: 'var(--neon-pink)' },
        { company: 'Amazon', role: 'Applied Scientist', package: '38 LPA', eligibility: '8.0+ CGPA', date: '2026-06-10', color: 'var(--neon-yellow)' },
        { company: 'Apple', role: 'iOS Developer', package: '40 LPA', eligibility: '8.8+ CGPA', date: '2026-06-15', color: 'var(--neon-cyan)' },
    ]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">PLACEMENT <span className="neon-text">DRIVES</span></h1>
                    <p>Secure your future at the world's leading tech giants.</p>
                </header>

                <div className="stats-row" style={{ marginTop: '3rem' }}>
                    <div className="info-box">
                        <p>ACTIVE DRIVES</p>
                        <h2 className="big-text">12</h2>
                    </div>
                    <div className="info-box" style={{ borderTopColor: 'var(--neon-purple)' }}>
                        <p>HIGHEST PACKAGE</p>
                        <h2 className="big-text" style={{ background: 'linear-gradient(to bottom, #fff, var(--neon-purple))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>50 LPA</h2>
                    </div>
                </div>

                <div className="info-box wide aesthetic-card">
                    <h3 className="glow-label">UPCOMING OPPORTUNITIES</h3>
                    <div className="request-list" style={{ marginTop: '2rem' }}>
                        {opportunities.map((opp, idx) => (
                            <motion.div 
                                key={idx}
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="request-item"
                                style={{ borderLeftColor: opp.color }}
                            >
                                <div className="req-info">
                                    <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                        <span className="req-type" style={{ background: opp.color, color: '#000' }}>{opp.package}</span>
                                        <span className="req-user">{opp.company.toUpperCase()}</span>
                                    </div>
                                    <h4 className="req-title" style={{ fontSize: '1.4rem' }}>{opp.role}</h4>
                                    <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', color: 'var(--text-silver)' }}>
                                        <span style={{ fontSize: '0.8rem' }}>ELIGIBILITY: {opp.eligibility}</span>
                                        <span style={{ fontSize: '0.8rem' }}>DRIVE DATE: {opp.date}</span>
                                    </div>
                                </div>
                                <button className="status-pill approved" style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    APPLY NOW <ExternalLink size={14} />
                                </button>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Placements;
