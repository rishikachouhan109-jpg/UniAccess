import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
    UserCheck, Users, Search, ChevronLeft, CheckCircle, 
    XCircle, LayoutDashboard, Calendar, FileText, Send, 
    Cpu, Bell, LogOut, Box, Trophy, MessageSquare, Plus, Edit, Book, CreditCard
} from 'lucide-react';
import axios from 'axios';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const OnlineAttendance = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole") || "student";
    const [activeTab, setActiveTab] = useState('attendance');
    const [searchTerm, setSearchTerm] = useState('');
    const [assignments] = useState([
        { id: 1, title: 'AI Neural Networks Project', dueDate: '2026-04-10', status: 'Pending Review', submissions: 12, total: 40 },
        { id: 2, title: 'Database Normalization Quiz', dueDate: '2026-04-08', status: 'Graded', submissions: 38, total: 40 },
        { id: 3, title: 'Operating Systems Kernel Lab', dueDate: '2026-04-15', status: 'Active', submissions: 5, total: 40 },
        { id: 4, title: 'Cloud Infrastructure Setup', dueDate: '2026-04-12', status: 'Active', submissions: 0, total: 40 },
    ]);

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);
    
    const [students] = useState([
        { id: 1, name: 'Rishi Student', enrollment: '0101CS221001', status: 'Present', gpa: 8.7 },
        { id: 2, name: 'Aditya Kumar', enrollment: '0101CS221002', status: 'Absent', gpa: 7.5 },
        { id: 3, name: 'Sneha Gupta', enrollment: '0101CS221003', status: 'Present', gpa: 9.2 },
        { id: 4, name: 'Rahul Verma', enrollment: '0101CS221004', status: 'Present', gpa: 8.1 },
    ]);

    const filteredStudents = students.filter(s => 
        (s.name || '').toLowerCase().includes(searchTerm.toLowerCase()) || 
        (s.enrollment || '').includes(searchTerm)
    );

    const handleMark = async (studentId, studentName, status) => {
        try {
            await axios.post('http://127.0.0.1:5000/api/attendance', {
                userId: studentId,
                subject: 'AI', // Default for now
                status,
                time: new Date().toLocaleTimeString()
            }, {
                headers: { 'x-auth-token': token }
            });
            alert(`Presence Synced: ${studentName} marked ${status}`);
        } catch (err) {
            console.error("❌ Sync Error:", err);
            alert("Protocol Failure: Could not sync presence.");
        }
    };

    const tabs = userRole === 'faculty' ? [
        { id: 'attendance', label: 'MARK ATTENDANCE', icon: <UserCheck size={18} /> },
        { id: 'material', label: 'UPLOAD MATERIAL', icon: <Box size={18} /> },
        { id: 'assignments', label: 'ASSIGNMENTS', icon: <FileText size={18} /> },
        { id: 'grades', label: 'UPLOAD GRADES', icon: <Trophy size={18} /> },
        { id: 'performance', label: 'PERFORMANCE', icon: <Search size={18} /> },
    ] : [
        { id: 'attendance', label: 'MY ATTENDANCE', icon: <UserCheck size={18} /> },
        { id: 'performance', label: 'PERFORMANCE', icon: <Search size={18} /> }
    ];

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">ACADEMIC <span className="neon-text">TERMINAL</span></h1>
                    <p>{userRole === 'faculty' ? 'Manage student attendance and academic records.' : 'Track your academic presence and performance metrics.'}</p>
                </header>

                <div className="dashboard-controls" style={{ display: 'flex', gap: '1rem', marginTop: '3rem', marginBottom: '2rem' }}>
                    {tabs.map(tab => (
                        <button 
                            key={tab.id}
                            className={`status-pill ${activeTab === tab.id ? 'approved' : ''}`}
                            onClick={() => setActiveTab(tab.id)}
                            style={{ cursor: 'pointer', border: '1px solid var(--neon-cyan)', background: activeTab === tab.id ? 'var(--neon-cyan)' : 'transparent', color: activeTab === tab.id ? '#000' : 'var(--neon-cyan)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}
                        >
                            {tab.icon} {tab.label}
                        </button>
                    ))}
                </div>

                <AnimatePresence mode="wait">
                    {activeTab === 'attendance' && (
                        <motion.div key="attendance" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card">
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
                                <h3 className="glow-label">{userRole === 'faculty' ? 'MARK STUDENT ATTENDANCE' : 'STUDENT VERIFICATION'}</h3>
                                <div style={{ position: 'relative' }}>
                                    <Search size={18} style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.4)' }} />
                                    <input 
                                        type="text" 
                                        placeholder="Search name or enrollment..." 
                                        value={searchTerm}
                                        onChange={(e) => setSearchTerm(e.target.value)}
                                        className="aesthetic-input"
                                        style={{ paddingLeft: '2.5rem', width: '250px' }}
                                    />
                                </div>
                            </div>
                            <div className="request-list">
                                {filteredStudents.map(stu => (
                                    <div key={stu.id} className="request-item" style={{ borderLeftColor: stu.status === 'Present' ? 'var(--neon-cyan)' : 'var(--neon-pink)' }}>
                                        <div className="req-info">
                                            <h4 className="req-title">{stu.name.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)' }}>{stu.enrollment}</p>
                                        </div>
                                        {userRole === 'faculty' ? (
                                            <div style={{ display: 'flex', gap: '1rem' }}>
                                                <button 
                                                    onClick={() => handleMark(stu.id, stu.name, 'Present')}
                                                    className="status-pill approved" 
                                                    style={{ cursor: 'pointer', background: 'var(--neon-cyan)', color: '#000', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', fontWeight: 'bold' }}
                                                >PRESENT</button>
                                                <button 
                                                    onClick={() => handleMark(stu.id, stu.name, 'Absent')}
                                                    className="status-pill rejected" 
                                                    style={{ cursor: 'pointer', background: 'transparent', border: '1px solid var(--neon-pink)', color: 'var(--neon-pink)', padding: '0.4rem 1rem', borderRadius: '4px' }}
                                                >ABSENT</button>
                                            </div>
                                        ) : (
                                            <span className={`status-pill ${stu.status === 'Present' ? 'approved' : 'rejected'}`} style={{ borderColor: stu.status === 'Present' ? 'var(--neon-cyan)' : 'var(--neon-pink)', color: stu.status === 'Present' ? 'var(--neon-cyan)' : 'var(--neon-pink)', border: '1px solid currentColor', padding: '0.3rem 0.8rem', borderRadius: '4px' }}>
                                                {stu.status.toUpperCase()}
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'material' && userRole === 'faculty' && (
                        <motion.div key="material" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="dashboard-grid">
                            <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-purple)' }}>
                                <Box size={32} color="var(--neon-purple)" />
                                <h4>UPLOAD NOTES</h4>
                                <p>Deploy PDF or DOCX research notes to the student matrix.</p>
                                <button className="nav-btn" style={{ marginTop: '1rem', width: '100%', borderColor: 'var(--neon-purple)', color: 'var(--neon-purple)', background: 'transparent', padding: '0.8rem', cursor: 'pointer' }}>UPLOAD</button>
                            </div>
                            <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-cyan)' }}>
                                <Cpu size={32} color="var(--neon-cyan)" />
                                <h4>VIDEO LECTURES</h4>
                                <p>Sync video stream links for asynchronous learning.</p>
                                <button className="nav-btn" style={{ marginTop: '1rem', width: '100%', borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)', background: 'transparent', padding: '0.8rem', cursor: 'pointer' }}>LINK SYNC</button>
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'assignments' && (
                        <motion.div key="assignments" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card">
                            <h3 className="glow-label">ASSIGNMENT TERMINAL</h3>
                            <div className="request-list" style={{ marginTop: '2rem' }}>
                                {assignments.map(asm => (
                                    <div key={asm.id} className="request-item" style={{ borderLeftColor: asm.status === 'Active' ? 'var(--neon-purple)' : 'var(--neon-cyan)' }}>
                                        <div className="req-info">
                                            <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                                <span className="req-type" style={{ background: 'rgba(157,0,255,0.1)', color: 'var(--neon-purple)', border: '1px solid currentColor', fontSize: '0.7rem', padding: '0.1rem 0.5rem' }}>{asm.status.toUpperCase()}</span>
                                                <h4 className="req-title">{asm.title.toUpperCase()}</h4>
                                            </div>
                                            <p style={{ color: 'var(--text-silver)', marginTop: '0.4rem' }}>DUE DATE: {asm.dueDate} • SUBMISSIONS: {asm.submissions}/{asm.total}</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem' }}>
                                            <button className="icon-action-btn" title="View Submissions"><Users size={16} /></button>
                                            <button className="icon-action-btn" title="Edit Assignment"><Edit size={16} /></button>
                                            <button className="icon-action-btn" style={{ color: 'var(--neon-pink)' }} title="Delete"><XCircle size={16} /></button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'grades' && userRole === 'faculty' && (
                        <motion.div key="grades" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card">
                            <h3 className="glow-label">GRADE EVALUATION TERMINAL</h3>
                            <div className="request-list" style={{ marginTop: '2rem' }}>
                                {students.map(stu => (
                                    <div key={stu.id} className="request-item" style={{ borderLeftColor: 'var(--neon-yellow)' }}>
                                        <div className="req-info">
                                            <h4 className="req-title">{stu.name.toUpperCase()}</h4>
                                            <p style={{ color: 'var(--text-silver)' }}>CURRENT GPA: {stu.gpa}</p>
                                        </div>
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                                            <input type="text" className="aesthetic-input" placeholder="Enter Grade" style={{ width: '100px', textAlign: 'center' }} />
                                            <button className="role-badge" style={{ background: 'var(--neon-yellow)', color: '#000', border: 'none', padding: '0.4rem 1rem', borderRadius: '4px', cursor: 'pointer', fontWeight: 'bold' }}>SUBMIT</button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {activeTab === 'performance' && (
                        <motion.div key="performance" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className="info-box wide aesthetic-card">
                            <h3 className="glow-label">ACADEMIC PERFORMANCE INSIGHTS</h3>
                            <p style={{ marginTop: '1rem', color: 'rgba(255,255,255,0.6)' }}>Performance analysis and data visualization are currently being processed in the background.</p>
                            <div style={{ marginTop: '2rem', height: '100px', background: 'rgba(255,255,255,0.02)', borderRadius: '4px', display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px dashed rgba(255,255,255,0.1)' }}>
                                <p style={{ color: 'rgba(255,255,255,0.3)', letterSpacing: '2px' }}>LOADING NEURAL DATA...</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default OnlineAttendance;
