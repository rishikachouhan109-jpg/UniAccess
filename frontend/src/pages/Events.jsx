import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ChevronLeft, Calendar, Clock, MapPin, Star, User, LayoutDashboard, Cpu, Bell, LogOut, UserCheck, Book, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Events = () => {
    const navigate = useNavigate();
    const [events] = useState([
        { id: 1, title: 'AI Research Symposium', date: '2026-04-10', time: '10:00 AM', venue: 'Main Auditorium', type: 'Academic', color: 'var(--neon-cyan)' },
        { id: 2, title: 'Hackathon 2026', date: '2026-04-15', time: '09:00 AM', venue: 'Innovation Lab', type: 'Quest', color: 'var(--neon-purple)' },
        { id: 3, title: 'Cultural Fest', date: '2026-05-01', time: '06:00 PM', venue: 'Campus Grounds', type: 'Event', color: 'var(--neon-pink)' },
        { id: 4, title: 'Placement Drive', date: '2026-04-20', time: '09:00 AM', venue: 'Seminar Hall', type: 'Career', color: 'var(--neon-yellow)' },
        { id: 5, title: 'Tech Talk: Web3', date: '2026-04-25', time: '02:00 PM', venue: 'CS Block', type: 'Technical', color: 'var(--neon-cyan)' },
        { id: 6, title: 'Sports Meet', date: '2026-05-05', time: '08:00 AM', venue: 'Sports Complex', type: 'Sports', color: 'var(--neon-purple)' },
    ]);

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">UNIVERSITY <span className="neon-text">EVENTS</span></h1>
                    <p>Track upcoming academic and cultural events.</p>
                </header>

                <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
                    {events.map((event) => (
                        <motion.div 
                            key={event.id}
                            whileHover={{ scale: 1.05 }}
                            className="feature-card aesthetic-card"
                            style={{ borderTop: `3px solid ${event.color}` }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                <h4 style={{ color: '#fff', fontSize: '1.4rem' }}>{event.title.toUpperCase()}</h4>
                                <span className="role-badge" style={{ borderColor: event.color, color: event.color }}>{event.type}</span>
                            </div>
                            
                            <div style={{ marginTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem', color: 'var(--text-silver)' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <Calendar size={18} color={event.color} /> {event.date}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <Clock size={18} color={event.color} /> {event.time}
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '0.8rem' }}>
                                    <MapPin size={18} color={event.color} /> {event.venue}
                                </div>
                            </div>

                            <button className="glow-submit-btn" style={{ marginTop: '1.5rem', padding: '0.8rem', fontSize: '0.9rem', background: `linear-gradient(135deg, ${event.color}, #000)` }}>
                                Join Event
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Events;