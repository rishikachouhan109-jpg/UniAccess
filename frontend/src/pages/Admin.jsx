import React, { useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import { motion, AnimatePresence } from 'framer-motion';
import { 
    Shield, ChevronLeft, CheckCircle, XCircle, Users, 
    Landmark, Book, Calendar, CreditCard, MessageSquare, 
    Trophy, Bell, Search, Plus, Edit, Trash2, Filter, LayoutDashboard, UserCheck, Send, Cpu, LogOut, FileText
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

export default function Admin() {
    const navigate = useNavigate();
    const [activeTab, setActiveTab] = useState('missions');
    const [data, setData] = useState([]);
    const [users, setUsers] = useState([]);
    const [finance, setFinance] = useState([]);
    const [reports, setReports] = useState([]);
    const [loading, setLoading] = useState(false);
    const token = localStorage.getItem('token');
    const userRole = localStorage.getItem('userRole');

    useEffect(() => {
        if (!token || userRole !== 'admin') {
            navigate('/dashboard');
        } else {
            fetchData();
        }
    }, [token, navigate, activeTab]);

    const fetchData = async () => {
        try {
            setLoading(true);
            if (activeTab === 'missions') {
                const res = await axios.get("http://127.0.0.1:5000/api/requests", {
                    headers: { "x-auth-token": token }
                });
                let requests = Array.isArray(res.data) ? res.data : [];
                
                if (requests.length === 0) {
                    requests = [
                        { _id: '1', title: 'Digital Library Access', type: 'document', description: 'Student requesting remote access to IEEE journals.', status: 'pending', userId: { name: 'Rishika Chouhan' }, createdAt: new Date() },
                        { _id: '2', title: 'Summer Internship NOC', type: 'internship', description: 'Application for NOC to join Microsoft Research.', status: 'approved', userId: { name: 'Kritika Kushwah' }, createdAt: new Date() },
                        { _id: '3', title: 'Server Maintenance', type: 'maintenance', description: 'Scheduled backup for the university main database.', status: 'pending', userId: { name: 'System Admin' }, createdAt: new Date() },
                        { _id: '4', title: 'Weekend Home Visit', type: 'gate', description: 'Requesting permission to visit home in Delhi this weekend.', userId: { name: 'Shagun Bhadouria' }, status: 'pending', createdAt: new Date() },
                        { _id: '5', title: 'Late Night Entry', type: 'gate', description: 'Returning from late night coaching class at 10 PM.', userId: { name: 'Khushi Verma' }, status: 'pending', createdAt: new Date() },
                        { _id: '6', title: 'Duty Leave for Sports', type: 'duty_leave', description: 'Participating in inter-university cricket tournament.', userId: { name: 'Poorva Pancholi' }, status: 'pending', createdAt: new Date() },
                    ];
                }
                setData(requests);
            } else if (activeTab === 'users') {
                setUsers([
                    { _id: '1', name: 'Rishika Chouhan', email: 'rishika@uni.com', role: 'student', dept: 'AIML', status: 'Active' },
                    { _id: '2', name: 'Ms Megha Chokhada', email: 'megha.c@uniaccess.edu', role: 'faculty', dept: 'Computer Science', status: 'Active' },
                    { _id: '3', name: 'Warden Smith', email: 'warden@uni.com', role: 'warden', dept: 'Hostel Block A', status: 'On Leave' },
                    { _id: '4', name: 'Admin Khushi', email: 'khushi@uni.com', role: 'admin', dept: 'Central Command', status: 'Active' },
                ]);
            } else if (activeTab === 'finance') {
                setFinance([
                    { _id: '1', title: 'Semester Tuition Fee', amount: '₹1,25,000', status: 'Processed', date: '2026-04-01', user: 'Rishika Chouhan' },
                    { _id: '2', title: 'Hostel & Mess Fee', amount: '₹45,000', status: 'Pending', date: '2026-04-03', user: 'Kritika Kushwah' },
                    { _id: '3', title: 'Examination Fee', amount: '₹2,500', status: 'Processed', date: '2026-04-04', user: 'Shagun Bhadouria' },
                    { _id: '4', title: 'Library Resource Grant', amount: '₹1.5L', status: 'Approved', date: '2026-03-28', user: 'Central Lib' },
                    { _id: '5', title: 'Lab Equipment Procurement', amount: '₹8.9L', status: 'Processed', date: '2026-03-25', user: 'Science Dept' },
                    { _id: '6', title: 'Student Scholarship', amount: '₹50,000', status: 'Pending', date: '2026-04-02', user: 'David Wilson' },
                    { _id: '7', title: 'Hostel Maintenance', amount: '₹2.2L', status: 'Approved', date: '2026-03-20', user: 'Warden Smith' },
                    { _id: '8', title: 'Sports Infrastructure Fund', amount: '₹3.6L', status: 'Initiated', date: '2026-04-01', user: 'Sports Dept' },
                ]);
            } else if (activeTab === 'analytics') {
                setReports([
                    { _id: '1', name: 'Annual Admission Report', type: 'PDF', size: '2.4MB', date: '2026-03-30' },
                    { _id: '2', name: 'Placement Statistics 2025', type: 'Excel', size: '1.1MB', date: '2026-03-15' },
                    { _id: '3', name: 'Infrastructure Audit', type: 'DOCX', size: '4.8MB', date: '2026-02-28' },
                ]);
            }
        } catch (err) {
            console.error("Fetch Error:", err);
            if (activeTab === 'missions') {
                setData([
                    { _id: '1', title: 'Digital Library Access', type: 'document', description: 'Student requesting remote access to IEEE journals.', status: 'pending', userId: { name: 'Rishika Chouhan' }, createdAt: new Date() },
                    { _id: '2', title: 'Summer Internship NOC', type: 'internship', description: 'Application for NOC to join Microsoft Research.', status: 'approved', userId: { name: 'Kritika Kushwah' }, createdAt: new Date() },
                    { _id: '3', title: 'Server Maintenance', type: 'maintenance', description: 'Scheduled backup for the university main database.', status: 'pending', userId: { name: 'System Admin' }, createdAt: new Date() },
                    { _id: '4', title: 'Weekend Home Visit', type: 'gate', description: 'Requesting permission to visit home in Delhi this weekend.', userId: { name: 'Shagun Bhadouria' }, status: 'pending', createdAt: new Date() },
                    { _id: '5', title: 'Late Night Entry', type: 'gate', description: 'Returning from late night coaching class at 10 PM.', userId: { name: 'Khushi Verma' }, status: 'pending', createdAt: new Date() },
                    { _id: '6', title: 'Duty Leave for Sports', type: 'duty_leave', description: 'Participating in inter-university cricket tournament.', userId: { name: 'Poorva Pancholi' }, status: 'pending', createdAt: new Date() },
                ]);
            }
        } finally {
            setLoading(false);
        }
    };

    const updateStatus = async (id, status) => {
          try {
              await axios.patch(`http://127.0.0.1:5000/api/requests/${id}/status`, 
                  { status, comment: "Processed by SYSTEM ADMIN" }, 
                  { headers: { "x-auth-token": token } }
            );
            alert(`Request ${status.toUpperCase()}!`);
            fetchData();
        } catch (err) {
            alert("Update failed!");
        }
    };

    const tabs = [
        { id: 'missions', label: 'REQUESTS', icon: <Send size={18} /> },
        { id: 'users', label: 'USERS', icon: <Users size={18} /> },
        { id: 'matrix', label: 'SYSTEM', icon: <Landmark size={18} /> },
        { id: 'finance', label: 'FEES CONTROL', icon: <CreditCard size={18} /> },
        { id: 'analytics', label: 'REPORTS', icon: <Trophy size={18} /> },
    ];

    const handleAddAgent = () => {
        const name = prompt("Enter Name:");
        const email = prompt("Enter Email:");
        const role = prompt("Enter Role (student/faculty/warden):");
        if (name && email && role) {
            const newUser = { _id: Date.now().toString(), name, email, role, dept: 'General' };
            setUsers(prev => [...prev, newUser]);
            alert(`User ${name} added.`);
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
                    <h1 className="main-title">ADMIN <span className="neon-text">PANEL</span></h1>
                    <p>System-wide management and oversight.</p>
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
                    {activeTab === 'missions' && (
                        <motion.div 
                            key="missions"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="info-box wide aesthetic-card"
                        >
                            <h3 className="glow-label">ACTIVE MISSION OVERVIEW</h3>
                            {loading ? (
                                <div className="loading-state">SYNCHRONIZING TERMINAL...</div>
                            ) : (
                                <div className="request-list" style={{ marginTop: '2rem' }}>
                                    {data.length === 0 ? (
                                        <div className="empty-state">NO ACTIVE MISSIONS FOUND.</div>
                                    ) : data.map((item) => (
                                        <motion.div 
                                            key={item._id} 
                                            className="request-item"
                                            style={{ borderLeftColor: item.status === 'approved' ? 'var(--neon-cyan)' : item.status === 'rejected' ? 'var(--neon-pink)' : 'var(--neon-yellow)' }}
                                        >
                                            <div className="req-info">
                                                <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.5rem' }}>
                                                    <span className="req-type" style={{ background: item.status === 'approved' ? 'rgba(0,242,255,0.1)' : 'rgba(255,0,122,0.1)', color: item.status === 'approved' ? 'var(--neon-cyan)' : 'var(--neon-pink)', border: '1px solid currentColor' }}>{item.type.toUpperCase()}</span>
                                                    <span className="req-user" style={{ color: 'rgba(255,255,255,0.4)' }}>{item.userId?.name?.toUpperCase() || 'UNKNOWN AGENT'}</span>
                                                </div>
                                                <h4 className="req-title">{item.title.toUpperCase()}</h4>
                                                <p style={{ color: 'var(--text-silver)', marginTop: '0.5rem' }}>{item.description}</p>
                                            </div>

                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                {item.status === 'pending' ? (
                                                    <>
                                                        <button onClick={() => updateStatus(item._id, "approved")} className="status-pill approved" style={{ cursor: 'pointer' }}>APPROVE</button>
                                                        <button onClick={() => updateStatus(item._id, "rejected")} className="status-pill rejected" style={{ cursor: 'pointer' }}>REJECT</button>
                                                    </>
                                                ) : (
                                                    <span className={`status-pill ${item.status}`}>{item.status.toUpperCase()}</span>
                                                )}
                                            </div>
                                        </motion.div>
                                    ))}
                                </div>
                            )}
                        </motion.div>
                    )}

                    {activeTab === 'users' && (
                        <motion.div 
                            key="users"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="info-box wide aesthetic-card"
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                <h3 className="glow-label">AGENT MANAGEMENT</h3>
                                <button 
                                    onClick={handleAddAgent}
                                    className="glow-submit-btn" 
                                    style={{ padding: '0.5rem 1rem', fontSize: '0.8rem' }}
                                ><Plus size={14} /> ADD AGENT</button>
                            </div>
                            <div className="request-list" style={{ marginTop: '2rem' }}>
                                {users.map(user => (
                                    <div key={user._id} className="request-item" style={{ borderLeftColor: 'var(--neon-purple)' }}>
                                        <div className="req-info">
                                            <span className="req-type" style={{ background: 'rgba(157,0,255,0.1)', color: 'var(--neon-purple)', border: '1px solid currentColor' }}>{user.role.toUpperCase()}</span>
                                            <h4 className="req-title">{user.name.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)' }}>{user.email} • {user.dept}</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="icon-action-btn" title="Edit"><Edit size={16} /></button>
                                            <button className="icon-action-btn" style={{ color: 'var(--neon-pink)' }} title="Terminate"><Trash2 size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'matrix' && (
                        <motion.div 
                            key="matrix"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="dashboard-grid"
                        >
                            <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-cyan)' }}>
                                <Landmark size={32} color="var(--neon-cyan)" />
                                <h4>DEPARTMENTS</h4>
                                <p>Manage academic divisions and research wings.</p>
                                <button className="nav-btn" style={{ marginTop: '1rem', width: '100%', borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)' }}>CONFIGURE</button>
                            </div>
                            <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-purple)' }}>
                                <Book size={32} color="var(--neon-purple)" />
                                <h4>COURSE MATRIX</h4>
                                <p>Assign subjects to faculty and manage syllabi.</p>
                                <button className="nav-btn" style={{ marginTop: '1rem', width: '100%', borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)' }}>MANAGE</button>
                            </div>
                            <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-pink)' }}>
                                <Calendar size={32} color="var(--neon-pink)" />
                                <h4>EXAM CONTROL</h4>
                                <p>Schedule examinations and publish results.</p>
                                <button className="nav-btn" style={{ marginTop: '1rem', width: '100%', borderColor: 'var(--neon-pink)', color: 'var(--neon-pink)' }}>DEPLOY</button>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'finance' && (
                        <motion.div 
                            key="finance"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="info-box wide aesthetic-card"
                        >
                            <h3 className="glow-label">FINANCIAL OVERSIGHT</h3>
                            <div className="request-list" style={{ marginTop: '2rem' }}>
                                {finance.map(item => (
                                    <div key={item._id} className="request-item" style={{ borderLeftColor: 'var(--neon-yellow)' }}>
                                        <div className="req-info">
                                            <span className="req-type" style={{ background: 'rgba(244,255,0,0.1)', color: 'var(--neon-yellow)', border: '1px solid currentColor' }}>{item.amount}</span>
                                            <h4 className="req-title">{item.title.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)' }}>BY: {item.user} • STATUS: {item.status} • DATE: {item.date}</p>
                                        </div>
                                        <button className="icon-action-btn" title="View Details"><FileText size={16} /></button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'analytics' && (
                        <motion.div 
                            key="analytics"
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, y: -20 }}
                            className="info-box wide aesthetic-card"
                        >
                            <h3 className="glow-label">SYSTEM REPORTS</h3>
                            <div className="request-list" style={{ marginTop: '2rem' }}>
                                {reports.map(report => (
                                    <div key={report._id} className="request-item" style={{ borderLeftColor: 'var(--neon-cyan)' }}>
                                        <div className="req-info">
                                            <span className="req-type" style={{ background: 'rgba(0,242,255,0.1)', color: 'var(--neon-cyan)', border: '1px solid currentColor' }}>{report.type}</span>
                                            <h4 className="req-title">{report.name.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)' }}>SIZE: {report.size} • GENERATED: {report.date}</p>
                                        </div>
                                        <button className="icon-action-btn" title="Download"><Edit size={16} /></button>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
}
