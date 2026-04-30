import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Landmark, MapPin, Globe, Mail, Phone, ChevronLeft, Award, Users, Book, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, UserCheck, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const UniversityDetails = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">UNIVERSITY <span className="neon-text">INFO</span></h1>
                    <p>Details about the university infrastructure and heritage.</p>
                </header>

                <div className="info-box wide aesthetic-card" style={{ marginTop: '3rem', position: 'relative' }}>
                    <div style={{ display: 'flex', gap: '3rem', alignItems: 'center', flexWrap: 'wrap' }}>
                        <div style={{ flex: 1, minWidth: '300px' }}>
                            <h2 style={{ fontSize: '2.5rem', color: '#fff', marginBottom: '1.5rem' }}>Global Excellence in <span className="neon-text">Computer Science</span></h2>
                            <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: 'var(--text-silver)' }}>
                                Founded in 2020, UniAccess Institute has pioneered the integration of advanced technology in higher education. 
                                Our mission is to build the next generation of engineers, linguists, and data scientists.
                            </p>
                            <div style={{ marginTop: '2rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><MapPin color="var(--neon-cyan)" /> Knowledge City, Tech Sector-99, Digital State</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Globe color="var(--neon-purple)" /> www.uniaccess-edu.com</div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}><Mail color="var(--neon-pink)" /> admissions@uniaccess.edu</div>
                            </div>
                        </div>
                        <motion.div 
                            animate={{ rotate: 360 }}
                            transition={{ duration: 50, repeat: Infinity, ease: "linear" }}
                            style={{ width: '200px', height: '200px', border: '2px dashed var(--neon-cyan)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                        >
                            <Landmark size={80} color="var(--neon-cyan)" />
                        </motion.div>
                    </div>
                </div>

                <div className="dashboard-grid">
                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-purple)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Award size={32} color="var(--neon-purple)" />
                            <h4>Accreditation</h4>
                        </div>
                        <p>Grade A++ by Academic Assessment Council. Top 10 in Research rankings worldwide.</p>
                    </div>
                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-cyan)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Users size={32} color="var(--neon-cyan)" />
                            <h4>Community</h4>
                        </div>
                        <p>Over 15,000 active students and 500+ faculty members across 12 departments.</p>
                    </div>
                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-pink)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <Book size={32} color="var(--neon-pink)" />
                            <h4>Infrastructure</h4>
                        </div>
                        <p>Quantum computing labs, 24/7 digital library, and smart tech-enabled hostels with gigabit fiber.</p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UniversityDetails;