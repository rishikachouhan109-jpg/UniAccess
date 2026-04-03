import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, User, Mail, Book, Star, Search, LayoutDashboard, Cpu, Bell, LogOut, Users, UserCheck, Trophy, CreditCard, Calendar } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const FacultyList = () => {
    const navigate = useNavigate();
    const [faculty] = useState([
        { id: 1, name: 'Dr. Alan Turing', subject: 'Artificial Intelligence', email: 'alan.t@uniaccess.edu', rating: 4.9, avatar: 'AT' },
        { id: 2, name: 'Prof. Grace Hopper', subject: 'Compiler Design', email: 'grace.h@uniaccess.edu', rating: 4.8, avatar: 'GH' },
        { id: 3, name: 'Dr. John von Neumann', subject: 'Computer Architecture', email: 'john.v@uniaccess.edu', rating: 5.0, avatar: 'JN' },
        { id: 4, name: 'Dr. Ada Lovelace', subject: 'Algorithm Analysis', email: 'ada.l@uniaccess.edu', rating: 4.9, avatar: 'AL' },
        { id: 5, name: 'Dr. Claude Shannon', subject: 'Information Theory', email: 'claude.s@uniaccess.edu', rating: 4.7, avatar: 'CS' },
        { id: 6, name: 'Prof. Donald Knuth', subject: 'Data Structures', email: 'donald.k@uniaccess.edu', rating: 5.0, avatar: 'DK' },
    ]);

    const [searchTerm, setSearchTerm] = useState('');

    const filteredFaculty = faculty.filter(f => 
        (f.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (f.subject || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">FACULTY <span className="neon-text">DIRECTORY</span></h1>
                    <p>Connect with your mentors and professors.</p>
                </header>

                <div className="info-box wide aesthetic-card" style={{ marginTop: '3rem' }}>
                    <div className="dashboard-controls" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                        <h3 className="glow-label">Search Mentors</h3>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-dim)' }} />
                            <input 
                                type="text" 
                                placeholder="Name or Subject..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="aesthetic-input"
                                style={{ paddingLeft: '2.5rem', width: '300px' }}
                            />
                        </div>
                    </div>

                    <div className="request-list">
                        {filteredFaculty.map((f) => (
                            <motion.div 
                                key={f.id}
                                whileHover={{ scale: 1.01 }}
                                className="request-item"
                                style={{ borderLeftColor: 'var(--neon-cyan)' }}
                            >
                                <div style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
                                    <div style={{ width: '60px', height: '60px', borderRadius: '50%', background: 'var(--neon-purple)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontSize: '1.2rem', fontWeight: 'bold' }}>
                                        {f.avatar}
                                    </div>
                                    <div className="req-info">
                                        <h4 className="req-title" style={{ fontSize: '1.4rem' }}>{f.name}</h4>
                                        <p style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>{f.subject}</p>
                                    </div>
                                </div>
                                <div style={{ display: 'flex', gap: '3rem', alignItems: 'center' }}>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-silver)' }}>
                                        <Mail size={18} color="var(--neon-purple)" /> {f.email}
                                    </div>
                                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--neon-yellow)' }}>
                                        <Star size={18} fill="var(--neon-yellow)" /> {f.rating}
                                    </div>
                                    <button className="glow-submit-btn" style={{ padding: '0.8rem 1.5rem', fontSize: '0.9rem' }}>
                                        Contact
                                    </button>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default FacultyList;