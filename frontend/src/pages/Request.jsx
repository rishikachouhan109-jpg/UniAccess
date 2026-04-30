import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, Send, LayoutDashboard, FileText, LogOut, UserCheck, Book, Calendar, Trophy, CreditCard, Cpu, Bell } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

export default function Request() {
    const navigate = useNavigate();
    const [type, setType] = useState('gate');
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [metadata, setMetadata] = useState({});
    const [assignments, setAssignments] = useState([]);
    const [requests, setRequests] = useState([]); // Added for Warden
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState('missions');
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem("userRole") || "student";

    useEffect(() => {
        if (!token) {
            navigate('/');
        } else {
            if (userRole === 'warden') {
                fetchWardenRequests();
            } else {
                fetchAssignments();
            }
        }
    }, [token, navigate, userRole]);

    const fetchWardenRequests = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/requests/pending', {
                headers: { 'x-auth-token': token }
            });
            // Strictly filter only hostel-related requests for warden
            // Types: 'gate' (gate pass), 'leave' (hostel leave), 'hostel' (maintenance/room issues)
            const hostelTypes = ['gate', 'leave', 'hostel'];
            const hostelRequests = res.data.filter(r => hostelTypes.includes(r.type?.toLowerCase()));
            setRequests(hostelRequests);
        } catch (err) {
            console.error("Fetch Error:", err);
            // Dummy requests for warden if fetch fails - strictly hostel related
            setRequests([
                { _id: '1', title: 'Weekend Home Visit', type: 'gate', description: 'Requesting permission to visit home in Delhi this weekend.', userId: { name: 'Rishika Chouhan' }, status: 'pending' },
                { _id: '2', title: 'Late Night Entry', type: 'gate', description: 'Returning from late night coaching class at 10 PM.', userId: { name: 'Kritika Kushwah' }, status: 'pending' },
                { _id: '3', title: 'Room Maintenance', type: 'hostel', description: 'Ceiling fan is making noise in room A-201.', userId: { name: 'Shagun Bhadouria' }, status: 'pending' },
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
            alert(`Permission ${status.toUpperCase()}!`);
            fetchWardenRequests();
        } catch (err) {
            // Local update for dummy data
            setRequests(prev => prev.filter(r => r._id !== id));
            alert(`Permission ${status.toUpperCase()}! (Mock)`);
        }
    };

    const fetchAssignments = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/assignments', {
                headers: { 'x-auth-token': token }
            });
            let data = Array.isArray(res.data) ? res.data : [];
            if (data.length === 0) {
                data = [
                    { title: 'AI Assignment 1', deadline: '2026-04-10', status: 'Pending' },
                    { title: 'ML Project Proposal', deadline: '2026-04-15', status: 'Submitted' },
                ];
            }
            setAssignments(data);
        } catch (err) {
            console.error("❌ Assignments Fetch Error:", err);
            setAssignments([
                { title: 'AI Assignment 1', deadline: '2026-04-10', status: 'Pending' },
                { title: 'ML Project Proposal', deadline: '2026-04-15', status: 'Submitted' },
            ]);
        } finally {
            setLoading(false);
        }
    };

    const handleMetadataChange = (name, value) => {
        setMetadata(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await axios.post('http://127.0.0.1:5000/api/requests', {
                type,
                title,
                description,
                metadata
            }, {
                headers: { 'x-auth-token': token }
            });
            alert("✅ Request Submitted Successfully!");
            setTitle('');
            setDescription('');
            setMetadata({});
        } catch (err) {
            alert("❌ Submission Error: Check your connection.");
        }
    };

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">SERVICE <span className="neon-text">REQUESTS</span></h1>
                    <p>Submit applications for gate passes, leaves, or documents.</p>
                </header>

                <div className="dashboard-controls" style={{ display: 'flex', gap: '1rem', marginTop: '2rem', marginBottom: '2rem' }}>
                    <button 
                        className={`status-pill ${activeTab === 'missions' ? 'approved' : ''}`}
                        onClick={() => setActiveTab('missions')}
                        style={{ cursor: 'pointer', border: '1px solid var(--neon-cyan)', background: activeTab === 'missions' ? 'var(--neon-cyan)' : 'transparent', color: activeTab === 'missions' ? '#000' : 'var(--neon-cyan)' }}
                    >
                        {userRole === 'warden' ? 'PENDING HOSTEL REQUESTS' : 'NEW MISSION'}
                    </button>
                    <button 
                        className={`status-pill ${activeTab === 'assignments' ? 'approved' : ''}`}
                        onClick={() => setActiveTab('assignments')}
                        style={{ cursor: 'pointer', border: '1px solid var(--neon-cyan)', background: activeTab === 'assignments' ? 'var(--neon-cyan)' : 'transparent', color: activeTab === 'assignments' ? '#000' : 'var(--neon-cyan)' }}
                    >
                        {userRole === 'warden' ? 'PROCESSED PERMISSIONS' : 'ASSIGNMENTS'}
                    </button>
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'missions' ? (
                        <motion.div 
                            key="missions"
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: 20 }}
                            className="info-box wide aesthetic-card"
                            style={{ marginBottom: '2rem' }}
                        >
                            <h3 className="glow-label">{userRole === 'warden' ? 'PENDING HOSTEL PERMISSIONS' : 'DEPLOY NEW MISSION'}</h3>
                            {userRole === 'warden' ? (
                                <div className="request-list" style={{ marginTop: '2rem' }}>
                                    {requests.length === 0 ? <div className="empty-state">NO PENDING HOSTEL REQUESTS.</div> : requests.map(req => (
                                        <div key={req._id} className="request-item" style={{ borderLeftColor: req.type === 'hostel' ? 'var(--neon-pink)' : 'var(--neon-purple)' }}>
                                            <div className="req-info">
                                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                    <span className="req-type" style={{ background: req.type === 'hostel' ? 'rgba(255,0,122,0.1)' : 'rgba(157,0,255,0.1)', color: req.type === 'hostel' ? 'var(--neon-pink)' : 'var(--neon-purple)', border: '1px solid currentColor' }}>{req.type.toUpperCase()}</span>
                                                    <h4 className="req-title">{req.title.toUpperCase()}</h4>
                                                </div>
                                                <p style={{ color: 'var(--text-silver)', marginTop: '0.5rem' }}>STUDENT: {req.userId?.name || 'UNKNOWN'} • {req.description}</p>
                                            </div>
                                            <div style={{ display: 'flex', gap: '0.8rem' }}>
                                                <button onClick={() => handleAction(req._id, 'approved')} className="status-pill approved" style={{ cursor: 'pointer', fontSize: '0.7rem' }}>APPROVE</button>
                                                <button onClick={() => handleAction(req._id, 'rejected')} className="status-pill rejected" style={{ cursor: 'pointer', fontSize: '0.7rem' }}>REJECT</button>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <form onSubmit={handleSubmit} style={{ marginTop: '2rem' }}>
                                    <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                        <label className="glow-label" style={{ fontSize: '0.7rem' }}>MISSION TYPE</label>
                                        <select 
                                            className="aesthetic-input" 
                                            value={type} 
                                            onChange={(e) => setType(e.target.value)}
                                            style={{ width: '100%', background: 'rgba(0,0,0,0.5)' }}
                                        >
                                            <option value="gate">Gate Pass</option>
                                            <option value="document">Document Request</option>
                                            <option value="internship">Internship NOC</option>
                                            <option value="grievance">Complaint/Grievance</option>
                                        </select>
                                    </div>

                                    <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                        <label className="glow-label" style={{ fontSize: '0.7rem' }}>MISSION TITLE</label>
                                        <input 
                                            type="text" 
                                            className="aesthetic-input" 
                                            placeholder="Brief objective..." 
                                            value={title}
                                            onChange={(e) => setTitle(e.target.value)}
                                            required
                                            style={{ width: '100%' }}
                                        />
                                    </div>

                                    <div className="input-group" style={{ marginBottom: '1.5rem' }}>
                                        <label className="glow-label" style={{ fontSize: '0.7rem' }}>INTEL / DESCRIPTION</label>
                                        <textarea 
                                            className="aesthetic-input" 
                                            placeholder="Detailed explanation of the mission..." 
                                            rows="4"
                                            value={description}
                                            onChange={(e) => setDescription(e.target.value)}
                                            required
                                            style={{ width: '100%' }}
                                        ></textarea>
                                    </div>

                                    <button type="submit" className="login-btn" style={{ width: '100%', padding: '1rem' }}>DEPLOY TO CENTRAL COMMAND</button>
                                </form>
                            )}
                        </motion.div>
                    ) : (
                        <motion.div 
                            key="assignments"
                            initial={{ opacity: 0, x: 20 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, x: -20 }}
                            className="info-box wide aesthetic-card"
                            style={{ marginBottom: '2rem' }}
                        >
                            <h3 className="glow-label">{userRole === 'warden' ? 'PROCESSED HOSTEL PERMISSIONS' : 'ACADEMIC MISSIONS (ASSIGNMENTS)'}</h3>
                            {userRole === 'warden' ? (
                                <div className="request-list" style={{ marginTop: '2rem' }}>
                                    {[
                                        { id: 1, name: 'Alice Smith', room: 'B-105', type: 'GATE PASS', status: 'APPROVED', date: '2026-04-03' },
                                        { id: 2, name: 'David Wilson', room: 'C-204', type: 'LEAVE', status: 'REJECTED', date: '2026-04-02' },
                                    ].map(log => (
                                        <div key={log.id} className="request-item" style={{ borderLeftColor: log.status === 'APPROVED' ? 'var(--neon-cyan)' : 'var(--neon-pink)' }}>
                                            <div className="req-info">
                                                <h4 className="req-title">{log.name.toUpperCase()}</h4>
                                                <p style={{ color: 'var(--text-silver)' }}>TYPE: {log.type} • ROOM {log.room} • DATE: {log.date}</p>
                                            </div>
                                            <span className={`status-pill ${log.status === 'APPROVED' ? 'approved' : 'rejected'}`}>{log.status}</span>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <>
                                    {loading ? (
                                        <div className="loading-state">SYNCING ASSIGNMENT PROTOCOLS...</div>
                                    ) : (
                                        <div className="request-list" style={{ marginTop: '2rem' }}>
                                            {assignments.length === 0 ? (
                                                <div className="empty-state">NO ACTIVE MISSIONS FOUND.</div>
                                            ) : assignments.map((asgn) => (
                                                <div key={asgn._id} className="request-item" style={{ borderLeftColor: 'var(--neon-purple)' }}>
                                                    <div className="req-info">
                                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                            <span className="req-type" style={{ background: 'rgba(157,0,255,0.1)', color: 'var(--neon-purple)', border: '1px solid currentColor' }}>{asgn.subject}</span>
                                                            <span style={{ color: 'var(--neon-pink)', fontSize: '0.7rem' }}>DUE: {new Date(asgn.dueDate).toLocaleDateString()}</span>
                                                        </div>
                                                        <h4 className="req-title" style={{ marginTop: '0.5rem' }}>{asgn.title.toUpperCase()}</h4>
                                                        <p style={{ color: 'var(--text-silver)', fontSize: '0.8rem' }}>{asgn.description}</p>
                                                    </div>
                                                    <button className="status-pill pending" style={{ cursor: 'pointer' }}>SUBMIT MISSION</button>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </>
                            )}
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}