import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { LayoutDashboard, Send, Cpu, Bell, LogOut, ChevronLeft, Search, UserCheck, Book, Calendar, Trophy, CreditCard } from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const NoticePage = () => {
    const navigate = useNavigate();
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const userRole = localStorage.getItem("userRole") || "student";
    const userName = localStorage.getItem("userName") || "User";
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    useEffect(() => {
        if (token) {
            fetchNotices();
        }
    }, [token]);

    const fetchNotices = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/notices', {
                headers: { 'x-auth-token': token }
            });
            let data = Array.isArray(res.data) ? res.data : [];
            
            if (userRole === 'warden') {
                data = [
                    { title: 'Hostel Maintenance', content: 'Cleaning of water tanks will take place this Sunday from 10 AM to 2 PM.', date: '2026-04-01', type: 'urgent', author: 'Maintenance Team' },
                    { title: 'Late Entry Policy', content: 'Students returning after 9 PM must register their entry in the digital logbook.', date: '2026-04-02', type: 'info', author: 'Warden Office' },
                    { title: 'New Room Allocation', content: 'Room allocation for the next semester starts next week. Check the portal for details.', date: '2026-04-03', type: 'event', author: 'Admin' },
                ];
            } else if (data.length === 0) {
                data = [
                    { title: 'Holiday Notice', content: 'The university will remain closed on April 10th for Spring Break.', date: '2026-04-01', type: 'info', author: 'Admin' },
                    { title: 'Exam Registration', content: 'Final registration for Mid-Sem exams ends on April 5th.', date: '2026-04-02', type: 'urgent', author: 'Exam Cell' },
                    { title: 'Hackathon 2026', content: 'Join the annual university hackathon. Registrations open now!', date: '2026-04-03', type: 'event', author: 'Admin' },
                ];
            }
            setNotices(data);
        } catch (err) {
            console.error("Error fetching notices", err);
            const dummyData = userRole === 'warden' ? [
                { title: 'Hostel Maintenance', content: 'Cleaning of water tanks will take place this Sunday from 10 AM to 2 PM.', date: '2026-04-01', type: 'urgent', author: 'Maintenance Team' },
                { title: 'Late Entry Policy', content: 'Students returning after 9 PM must register their entry in the digital logbook.', date: '2026-04-02', type: 'info', author: 'Warden Office' },
            ] : [
                { title: 'Holiday Notice', content: 'The university will remain closed on April 10th for Spring Break.', date: '2026-04-01', type: 'info', author: 'Admin' },
                { title: 'Exam Registration', content: 'Final registration for Mid-Sem exams ends on April 5th.', date: '2026-04-02', type: 'urgent', author: 'Exam Cell' },
            ];
            setNotices(dummyData);
        } finally {
            setLoading(false);
        }
    };

    const filteredNotices = notices.filter(n => 
        (n.title || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (n.content || '').toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">{userRole === 'warden' ? 'HOSTEL' : 'UNIVERSITY'} <span className="neon-text">NOTICES</span></h1>
                    <p>{userRole === 'warden' ? 'Stay updated with hostel-specific announcements and requests.' : 'Stay updated with the latest academic and event announcements.'}</p>
                </header>

                <div className="info-box wide" style={{marginTop: '3rem'}}>
                    <div className="dashboard-controls" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem', flexWrap: 'wrap', gap: '2rem'}}>
                        <h3 className="glow-label" style={{ fontSize: '1.5rem', margin: 0 }}>BROADCAST FEED</h3>
                        <div style={{ position: 'relative' }}>
                            <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                            <input 
                                type="text" 
                                placeholder="SEARCH INTEL..." 
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="aesthetic-input"
                                style={{ paddingLeft: '3rem', width: '300px' }}
                            />
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">SYNCHRONIZING FEED...</div>
                    ) : (
                        <div className="request-list">
                            {filteredNotices.length > 0 ? filteredNotices.map(notice => (
                                <motion.div 
                                    key={notice._id} 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="request-item" 
                                    style={{borderLeftColor: notice.type === 'urgent' ? 'var(--neon-pink)' : 'var(--neon-purple)'}}
                                >
                                    <div className="req-info">
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                            <span className="status-pill" style={{ 
                                                background: notice.type === 'urgent' ? 'rgba(255, 0, 122, 0.1)' : 'rgba(157, 0, 255, 0.1)', 
                                                color: notice.type === 'urgent' ? 'var(--neon-pink)' : 'var(--neon-purple)',
                                                borderColor: notice.type === 'urgent' ? 'var(--neon-pink)' : 'var(--neon-purple)',
                                                border: '1px solid'
                                            }}>
                                                {notice.type.toUpperCase()}
                                            </span>
                                            <span className="req-user">{notice.author} • {new Date(notice.date).toLocaleDateString()}</span>
                                        </div>
                                        <h3 className="req-title">{notice.title.toUpperCase()}</h3>
                                        <p style={{marginTop: '0.8rem', color: 'rgba(255,255,255,0.6)', lineHeight: '1.6'}}>{notice.content}</p>
                                    </div>
                                </motion.div>
                            )) : (
                                <div className="empty-state">NO INTEL BROADCASTS FOUND.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default NoticePage;