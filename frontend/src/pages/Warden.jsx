import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Shield, Clock, MapPin, Phone, ChevronLeft, UserCheck, 
    UserX, LayoutDashboard, Calendar, FileText, Send, 
    Cpu, Bell, LogOut, Users, Box, MessageSquare, Search, Book, Trophy, CreditCard
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Warden = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole");
    const [activeTab, setActiveTab] = useState('records');
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(false);

    useEffect(() => {
        if (!token) {
            navigate('/');
        } else if (userRole === 'warden') {
            fetchRequests();
        }
    }, [token, navigate, userRole]);

    const fetchRequests = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/requests/pending', {
                headers: { 'x-auth-token': token }
            });
            // Strictly filter only hostel-related requests for warden (gate, leave, hostel)
            const hostelTypes = ['gate', 'leave', 'hostel'];
            setRequests(res.data.filter(r => hostelTypes.includes(r.type?.toLowerCase())));
        } catch (err) {
            console.error("Fetch Error:", err);
            // Dummy requests if fetch fails
            setRequests([
                { _id: '1', title: 'Weekend Leave', type: 'gate', description: 'Going home for weekend', userId: { name: 'Rishika Chouhan' }, createdAt: new Date() },
                { _id: '2', title: 'Late Entry', type: 'gate', description: 'Returning from coaching late', userId: { name: 'Kritika Kushwah' }, createdAt: new Date() },
                { _id: '3', title: 'Fan Repair', type: 'hostel', description: 'Ceiling fan is making noise in room A-201', userId: { name: 'Shagun Bhadouria' }, createdAt: new Date() },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (id, status) => {
        try {
            await axios.patch(`http://127.0.0.1:5000/api/requests/${id}/status`, 
                { status, comment: "Processed by WARDEN" }, 
                { headers: { "x-auth-token": token } }
            );
            alert(`Request ${status.toUpperCase()}!`);
            fetchRequests();
        } catch (err) {
            alert("Action failed!");
        }
    };

    const [students] = useState([
        { id: '101', name: 'Rishika Chouhan', room: 'A-201', status: 'IN', phone: '+91 9988776655' },
        { id: '102', name: 'Kritika Kushwah', room: 'B-105', status: 'OUT', phone: '+91 9988776656' },
        { id: '103', name: 'Shagun Bhadouria', room: 'A-302', status: 'IN', phone: '+91 9988776657' },
        { id: '104', name: 'Khushi Verma', room: 'B-106', status: 'IN', phone: '+91 9988776658' },
        { id: '105', name: 'Poorva Pancholi', room: 'C-302', status: 'IN', phone: '+91 9988776659' },
        { id: '106', name: 'Siddharth Toshniwal', room: 'A-204', status: 'OUT', phone: '+91 9988776660' },
        { id: '107', name: 'Priya Sharma', room: 'B-108', status: 'IN', phone: '+91 9988776661' },
        { id: '108', name: 'Vikram Singh', room: 'C-305', status: 'OUT', phone: '+91 9988776662' },
    ]);

    const [rooms] = useState([
        { wing: 'A', rooms: [
            { no: '201', status: 'Occupied', student: 'Rishika' }, 
            { no: '202', status: 'Available', student: '-' }, 
            { no: '203', status: 'Maintenance', student: '-' },
            { no: '204', status: 'Occupied', student: 'Siddharth' }
        ] },
        { wing: 'B', rooms: [
            { no: '105', status: 'Occupied', student: 'Kritika' }, 
            { no: '106', status: 'Occupied', student: 'Khushi' }, 
            { no: '107', status: 'Available', student: '-' },
            { no: '108', status: 'Occupied', student: 'Priya' }
        ] },
        { wing: 'C', rooms: [
            { no: '301', status: 'Available', student: '-' }, 
            { no: '302', status: 'Occupied', student: 'Poorva' },
            { no: '305', status: 'Occupied', student: 'Vikram' }
        ] },
    ]);

    const [logs] = useState([
        { id: 1, student: 'Kritika Kushwah', room: 'B-105', type: 'EXIT', time: '04:00 PM', date: '2026-04-03' },
        { id: 2, student: 'Rishika Chouhan', room: 'A-201', type: 'ENTRY', time: '08:30 PM', date: '2026-04-03' },
        { id: 3, student: 'Shagun Bhadouria', room: 'A-302', type: 'ENTRY', time: '07:45 PM', date: '2026-04-03' },
        { id: 4, student: 'Khushi Verma', room: 'B-106', type: 'ENTRY', time: '09:00 PM', date: '2026-04-03' },
        { id: 5, student: 'Poorva Pancholi', room: 'C-302', type: 'ENTRY', time: '08:15 PM', date: '2026-04-03' },
        { id: 6, student: 'Siddharth Toshniwal', room: 'A-204', type: 'EXIT', time: '05:30 PM', date: '2026-04-03' },
        { id: 7, student: 'Priya Sharma', room: 'B-108', type: 'ENTRY', time: '07:00 PM', date: '2026-04-03' },
        { id: 8, student: 'Vikram Singh', room: 'C-305', type: 'EXIT', time: '06:00 PM', date: '2026-04-03' },
    ]);

    const tabs = userRole === 'warden' ? [
        { id: 'records', label: 'STUDENTS', icon: <Users size={18} /> },
        { id: 'requests', label: 'LEAVE REQS', icon: <Send size={18} /> },
        { id: 'rooms', label: 'ROOM MATRIX', icon: <Box size={18} /> },
        { id: 'logs', label: 'IN/OUT LOGS', icon: <Clock size={18} /> },
    ] : [];

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">WARDEN <span className="neon-text">PANEL</span></h1>
                    <p>Manage hostel students and leave requests.</p>
                </header>

                <div className="dashboard-controls" style={{ display: 'flex', gap: '1rem', marginTop: '3rem', marginBottom: '2rem' }}>
                    {tabs.map(tab => (
                        <button 
                            key={tab.id}
                            className={`status-pill ${activeTab === tab.id ? 'approved' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                            style={{ cursor: 'pointer', border: '1px solid var(--neon-cyan)', background: activeTab === tab.id ? 'var(--neon-cyan)' : 'transparent', color: activeTab === tab.id ? '#000' : 'var(--neon-cyan)' }}
                        >
                            {tab.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'records' && (
                        <motion.div key="records" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card" style={{ marginBottom: '2rem' }}>
                            <h3 className="glow-label">HOSTEL STUDENT DIRECTORY</h3>
                            <div className="request-list" style={{ marginTop: '1.5rem' }}>
                                {students.map(stu => (
                                    <div key={stu.id} className="request-item" style={{ borderLeftColor: 'var(--neon-cyan)', padding: '0.8rem 1.2rem', marginBottom: '0.5rem' }}>
                                        <div className="req-info" style={{ gap: '0.2rem' }}>
                                            <span className="req-type" style={{ background: 'rgba(0,242,255,0.1)', color: 'var(--neon-cyan)', border: '1px solid currentColor', fontSize: '0.65rem', padding: '0.1rem 0.3rem', width: 'fit-content' }}>ROOM {stu.room}</span>
                                            <h4 className="req-title" style={{ fontSize: '1rem' }}>{stu.name.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)', fontSize: '0.75rem' }}>{stu.phone}</p>
                                        </div>
                                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                            <span className={`status-pill ${stu.status === 'IN' ? 'approved' : 'rejected'}`} style={{ fontSize: '0.65rem', padding: '0.2rem 0.6rem' }}>{stu.status}</span>
                                            <button className="icon-action-btn" style={{ width: '28px', height: '28px' }}><MessageSquare size={14} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'requests' && (
                        <motion.div key="requests" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card" style={{ marginBottom: '2rem' }}>
                            <h3 className="glow-label">GATE PASS PROTOCOLS</h3>
                            {loading ? <div className="loading-state">FETCHING LEAVE REQUESTS...</div> : (
                                <div className="request-list" style={{ marginTop: '1.5rem' }}>
                                    {requests.length === 0 ? <div className="empty-state">NO PENDING LEAVE REQUESTS.</div> : requests.map(req => (
                                        <div key={req._id} className="request-item" style={{ borderLeftColor: req.type === 'hostel' ? 'var(--neon-pink)' : 'var(--neon-purple)', padding: '0.8rem 1.2rem', marginBottom: '0.5rem' }}>
                                            <div className="req-info" style={{ gap: '0.2rem' }}>
                                                <span className="req-type" style={{ 
                                                    background: req.type === 'hostel' ? 'rgba(255,0,122,0.1)' : 'rgba(157,0,255,0.1)', 
                                                    color: req.type === 'hostel' ? 'var(--neon-pink)' : 'var(--neon-purple)', 
                                                    border: '1px solid currentColor', 
                                                    fontSize: '0.65rem', 
                                                    padding: '0.1rem 0.3rem', 
                                                    width: 'fit-content' 
                                                }}>{req.type?.toUpperCase() || 'GATE PASS'}</span>
                                                <h4 className="req-title" style={{ fontSize: '1rem' }}>{req.title.toUpperCase()}</h4>
                                                <p style={{ color: 'var(--text-silver)', fontSize: '0.75rem' }}>{req.userId?.name || 'STUDENT'} • {req.description}</p>
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.8rem' }}>
                                                <button onClick={() => handleAction(req._id, 'approved')} className="status-pill approved" style={{ cursor: 'pointer', fontSize: '0.65rem', padding: '0.3rem 0.8rem' }}>APPROVE</button>
                                                <button onClick={() => handleAction(req._id, 'rejected')} className="status-pill rejected" style={{ cursor: 'pointer', fontSize: '0.65rem', padding: '0.3rem 0.8rem' }}>REJECT</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'rooms' && (
                        <motion.div key="rooms" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card" style={{ marginBottom: '2rem' }}>
                            <h3 className="glow-label">HOSTEL ROOM MATRIX</h3>
                            <div className="dashboard-grid" style={{ marginTop: '1.5rem' }}>
                                {rooms.map(wing => (
                                    <div key={wing.wing} className="wing-section">
                                        <h4 className="glow-label" style={{ fontSize: '0.8rem', marginBottom: '0.8rem' }}>WING {wing.wing}</h4>
                                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.8rem' }}>
                                            {wing.rooms.map(room => (
                                                <div key={room.no} className="aesthetic-card" style={{ padding: '0.6rem', minWidth: '100px', textAlign: 'center', borderTop: `2px solid ${room.status === 'Occupied' ? 'var(--neon-cyan)' : room.status === 'Available' ? 'var(--neon-purple)' : 'var(--neon-pink)'}` }}>
                                                    <p style={{ fontWeight: 'bold', fontSize: '0.9rem' }}>{room.no}</p>
                                                    <p style={{ fontSize: '0.6rem', color: 'rgba(255,255,255,0.5)' }}>{room.student}</p>
                                                    <span style={{ fontSize: '0.5rem', padding: '0.1rem 0.3rem', borderRadius: '2px', background: 'rgba(255,255,255,0.05)', marginTop: '0.3rem', display: 'inline-block' }}>{room.status.toUpperCase()}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'logs' && (
                        <motion.div key="logs" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card" style={{ marginBottom: '2rem' }}>
                            <h3 className="glow-label">ENTRY / EXIT LOGS</h3>
                            <div className="request-list" style={{ marginTop: '1.5rem' }}>
                                {logs.map(log => (
                                    <div key={log.id} className="request-item" style={{ borderLeftColor: log.type === 'ENTRY' ? 'var(--neon-cyan)' : 'var(--neon-pink)', padding: '0.8rem 1.2rem', marginBottom: '0.5rem' }}>
                                        <div className="req-info">
                                            <h4 className="req-title" style={{ fontSize: '1rem' }}>{log.student.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)', fontSize: '0.75rem' }}>ROOM {log.room} • {log.date}</p>
                                        </div>
                                        <div style={{ textAlign: 'right' }}>
                                            <p style={{ fontWeight: 'bold', color: log.type === 'ENTRY' ? 'var(--neon-cyan)' : 'var(--neon-pink)', fontSize: '0.85rem' }}>{log.type}</p>
                                            <p style={{ fontSize: '0.7rem', color: 'rgba(255,255,255,0.4)' }}>{log.time}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default Warden;
