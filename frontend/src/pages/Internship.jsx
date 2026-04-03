import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Box, ChevronLeft, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, UserCheck, Book, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

export default function Internships() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [opportunities] = useState([
        { company: 'Google', role: 'Software Engineering Intern', duration: '6 Months', stipend: '₹1.0L/mo', type: 'Remote', color: 'var(--neon-cyan)' },
        { company: 'Microsoft', role: 'Data Science Intern', duration: '3 Months', stipend: '₹80k/mo', type: 'Hybrid', color: 'var(--neon-purple)' },
        { company: 'Amazon', role: 'SDE Intern', duration: '6 Months', stipend: '₹75k/mo', type: 'On-site', color: 'var(--neon-pink)' },
        { company: 'Adobe', role: 'UI/UX Designer', duration: '4 Months', stipend: '₹60k/mo', type: 'Remote', color: 'var(--neon-yellow)' },
        { company: 'Tesla', role: 'Autopilot Intern', duration: '6 Months', stipend: '₹90k/mo', type: 'Remote', color: 'var(--neon-cyan)' },
    ]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">INTERNSHIP <span className="neon-text">PORTAL</span></h1>
                    <p>Discover high-stakes internships and career opportunities.</p>
                </header>

                <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
                    <div className="info-box wide aesthetic-card" style={{ flex: 1.5 }}>
                        <h3 className="glow-label">ACTIVE QUESTS</h3>
                        <div className="request-list" style={{ marginTop: '2rem' }}>
                            {opportunities.map((opp, idx) => (
                                <motion.div 
                                    key={idx}
                                    initial={{ opacity: 0, x: -10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className="request-item"
                                    style={{ borderLeftColor: opp.color }}
                                >
                                    <div className="req-info">
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                            <span className="req-type" style={{ background: opp.color, color: '#000' }}>{opp.stipend}</span>
                                            <span className="req-user">{opp.company.toUpperCase()}</span>
                                        </div>
                                        <h4 className="req-title" style={{ fontSize: '1.4rem' }}>{opp.role}</h4>
                                        <div style={{ display: 'flex', gap: '2rem', marginTop: '0.5rem', color: 'var(--text-silver)' }}>
                                            <span style={{ fontSize: '0.8rem' }}>DURATION: {opp.duration}</span>
                                            <span style={{ fontSize: '0.8rem' }}>TYPE: {opp.type}</span>
                                        </div>
                                    </div>
                                    <button className="status-pill approved" style={{ cursor: 'pointer' }}>
                                        VIEW QUEST
                                    </button>
                                </motion.div>
                            ))}
                        </div>
                    </div>

                    <motion.div 
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="info-box aesthetic-card" 
                        style={{ flex: 1 }}
                    >
                        <h3 className="glow-label">DEPLOYMENT FORM</h3>
                        <div className="request-list" style={{ marginTop: '2rem' }}>
                            <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                <label className="glow-label" style={{ fontSize: '0.7rem', color: 'var(--text-silver)' }}>COMPANY NAME</label>
                                <input type="text" className="aesthetic-input" placeholder="Enter target company..." style={{ width: '100%' }} />
                            </div>
                            <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                <label className="glow-label" style={{ fontSize: '0.7rem', color: 'var(--text-silver)' }}>DURATION (MONTHS)</label>
                                <input type="number" className="aesthetic-input" placeholder="e.g. 6" style={{ width: '100%' }} />
                            </div>
                            <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                <label className="glow-label" style={{ fontSize: '0.7rem', color: 'var(--text-silver)' }}>OFFER LETTER (ENCRYPTED PDF)</label>
                                <div style={{ border: '1px dashed var(--neon-cyan)', padding: '1rem', textAlign: 'center', cursor: 'pointer', background: 'rgba(0, 242, 255, 0.05)', fontSize: '0.8rem' }}>
                                    <span style={{ color: 'var(--neon-cyan)' }}>📁 UPLOAD MISSION INTEL</span>
                                    <input type="file" style={{ display: 'none' }} />
                                </div>
                            </div>
                            <button className="login-btn" style={{ width: '100%', marginTop: '1rem', padding: '1rem' }}>SUBMIT QUEST</button>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
}