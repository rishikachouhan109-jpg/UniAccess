import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion } from 'framer-motion';
import { 
    LayoutDashboard, UserCheck, BookOpen, Trophy, 
    CreditCard, MessageSquare, Shield, Landmark, 
    Bell, LogOut, Send, Search, Filter, Cpu,
    Calendar, Clock, Users, Briefcase, Book, Box, FileText,
    User, GraduationCap, Building2, HelpCircle
} from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Dashboard = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const [requests, setRequests] = useState([]);
    const [pendingRequests, setPendingRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({ totalStudents: 1250, attendance: 0, performance: 0 });
    const userName = localStorage.getItem("userName") || "User";
    const userRole = localStorage.getItem("userRole") || "student";

    useEffect(() => {
        if (!token) {
            navigate('/');
        } else {
            fetchData();
            fetchAnalytics();
        }
    }, [token, navigate]);

    const fetchAnalytics = async () => {
        try {
            // Fetch both in parallel but handle errors individually
            const [attRes, resRes] = await Promise.allSettled([
                axios.get('http://127.0.0.1:5000/api/attendance', { headers: { 'x-auth-token': token } }),
                axios.get('http://127.0.0.1:5000/api/results', { headers: { 'x-auth-token': token } })
            ]);

            let attData = [];
            if (attRes.status === 'fulfilled') {
                attData = Array.isArray(attRes.value.data) ? attRes.value.data : [];
            }

            let resData = [];
            if (resRes.status === 'fulfilled') {
                resData = Array.isArray(resRes.value.data) ? resRes.value.data : [];
            }

            const attended = attData.filter(a => a.status === 'Present').length;
            const totalAtt = attData.length;
            
            // Fallback to dummy data if API returns empty
            let attPer = totalAtt > 0 ? Math.round((attended / totalAtt) * 100) : 78;
            let avgGPA = resData.length > 0 ? (resData.reduce((acc, curr) => acc + (curr.gpa || 0), 0) / resData.length).toFixed(2) : 8.85;

            setStats({
                totalStudents: 1250,
                attendance: attPer,
                performance: avgGPA
            });
        } catch (err) {
            console.error("❌ Analytics Error:", err);
            // Fallback in case of total failure
            setStats({
                totalStudents: 1250,
                attendance: 78,
                performance: 8.85
            });
        }
    };

    const fetchData = async () => {
        try {
            setLoading(true);
            
            // Everyone can see their own missions
            const myRes = await axios.get('http://127.0.0.1:5000/api/requests/my-requests', {
                headers: { 'x-auth-token': token }
            });
            setRequests(myRes.data);

            // Non-students also see pending missions from others
            if (userRole !== 'student') {
                const pendingRes = await axios.get('http://127.0.0.1:5000/api/requests/pending', {
                    headers: { 'x-auth-token': token }
                });
                setPendingRequests(pendingRes.data);
            }
        } catch (err) {
            console.error("❌ Data Fetch Error:", err.response?.data || err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleAction = async (requestId, status) => {
        try {
            await axios.patch(`http://127.0.0.1:5000/api/requests/${requestId}/status`, { status, comment: "Processed by " + userRole }, {
                headers: { 'x-auth-token': token }
            });
            fetchData();
        } catch (err) {
            console.error("Error updating request", err);
        }
    };

    const [searchTerm, setSearchTerm] = useState('');
    const [filterType, setFilterType] = useState('all');

    const filteredRequests = (userRole === 'student' ? requests : [...requests, ...pendingRequests]).filter(req => {
        const title = req.title || '';
        const userName = req.userId?.name || '';
        const matchesSearch = title.toLowerCase().includes(searchTerm.toLowerCase()) || 
                             userName.toLowerCase().includes(searchTerm.toLowerCase());
        
        // Warden should only see hostel-related activity (gate, leave, hostel)
        if (userRole === 'warden') {
            const hostelTypes = ['gate', 'leave', 'hostel'];
            if (!hostelTypes.includes(req.type?.toLowerCase())) return false;
        }

        // Faculty should NOT see hostel-related activity (gate, leave, hostel)
        if (userRole === 'faculty') {
            const hostelTypes = ['gate', 'leave', 'hostel'];
            if (hostelTypes.includes(req.type?.toLowerCase())) return false;
        }

        // Admin sees all requests from all panels (no filter)

        const matchesType = filterType === 'all' || req.type === filterType;
        return matchesSearch && matchesType;
    });

    const getFeaturesByRole = () => {
        // Only show features that are NOT in the sidebar to avoid duplicates
        const studentFeatures = [
            { name: 'My Profile', icon: <User />, path: '/profile', color: 'var(--neon-cyan)', desc: 'Manage your student profile and settings.' },
            { name: 'University Info', icon: <Building2 />, path: '/university', color: 'var(--neon-cyan)', desc: 'General information about the university.' },
            { name: 'Help Desk', icon: <HelpCircle />, path: '/feedback', color: 'var(--neon-purple)', desc: 'Get support or provide feedback.' },
            { name: 'Internships', icon: <Briefcase />, path: '/internship', color: 'var(--neon-pink)', desc: 'Explore career and internship opportunities.' },
            { name: 'Placements', icon: <GraduationCap />, path: '/placements', color: 'var(--neon-yellow)', desc: 'Track placement drives and results.' },
            { name: 'Events', icon: <Calendar />, path: '/events', color: 'var(--neon-purple)', desc: 'Check upcoming university events.' },
        ];

        const facultyFeatures = [
            { name: 'Mark Attendance', icon: <UserCheck />, path: '/online-attendance', color: 'var(--neon-cyan)', desc: 'Upload daily student attendance.' },
            { name: 'Course Management', icon: <Book />, path: '/syllabus', color: 'var(--neon-purple)', desc: 'Manage your courses and syllabus.' },
            { name: 'Faculty List', icon: <Users />, path: '/faculty-list', color: 'var(--neon-yellow)', desc: 'View and contact other faculty members.' },
        ];

        const wardenFeatures = [
            { name: 'Student Records', icon: <Users />, path: '/warden', color: 'var(--neon-cyan)', desc: 'Manage hostel student data.' },
            { name: 'Leave Requests', icon: <Send />, path: '/request', color: 'var(--neon-pink)', desc: 'Approve or reject leave requests.' },
        ];

        const adminFeatures = [
            { name: 'System Admin', icon: <Shield />, path: '/admin', color: 'var(--neon-pink)', desc: 'Manage system-wide settings and users.' },
        ];

        if (userRole === 'faculty') return facultyFeatures;
        if (userRole === 'warden') return wardenFeatures;
        if (userRole === 'admin') return adminFeatures;
        return studentFeatures;
    };

    const features = getFeaturesByRole();

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <motion.h1 
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        className="main-title"
                    >
                        {userRole === 'student' ? 'Student Dashboard' : 
                         userRole === 'faculty' ? 'Faculty Terminal' : 
                         userRole === 'warden' ? 'Hostel Dashboard' : 'Admin Panel'}
                    </motion.h1>
                    <div className="user-info">
                        <p>Welcome, <strong>{userName.toUpperCase()}</strong></p>
                        <span className="role-badge" style={{ 
                            background: userRole === 'admin' ? 'var(--neon-pink)' : 
                                       userRole === 'faculty' ? 'var(--neon-purple)' : 
                                       userRole === 'warden' ? 'var(--neon-yellow)' : 'var(--neon-cyan)',
                            color: '#000'
                        }}>{userRole.toUpperCase()}</span>
                    </div>
                </header>

                {/* --- STATS ROW --- */}
                <div className="stats-row">
                    <div className="info-box">
                        <p>{userRole === 'student' ? 'My Requests' : 'Pending Requests'}</p>
                        <h2 className="big-text" style={{ color: userRole === 'student' ? 'var(--neon-cyan)' : 'var(--neon-pink)' }}>
                            {userRole === 'student' ? requests.length : pendingRequests.length}
                        </h2>
                        <p style={{ marginTop: '0.5rem', color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>
                            {userRole === 'student' ? 'Active Submissions' : 'Needs Approval'}
                        </p>
                    </div>
                    {userRole === 'student' ? (
                        <>
                            <div className="info-box" style={{ borderTopColor: 'var(--neon-cyan)' }}>
                                <p>Attendance</p>
                                <h2 className="big-text" style={{ color: 'var(--neon-cyan)' }}>{stats.attendance}%</h2>
                                <p style={{ marginTop: '0.5rem', color: 'var(--neon-cyan)', fontSize: '0.8rem' }}>Current Presence</p>
                            </div>
                            <div className="info-box" style={{ borderTopColor: 'var(--neon-yellow)' }}>
                                <p>Performance</p>
                                <h2 className="big-text" style={{ color: 'var(--neon-yellow)' }}>{stats.performance}</h2>
                                <p style={{ marginTop: '0.5rem', color: 'var(--neon-yellow)', fontSize: '0.8rem' }}>Avg GPA</p>
                            </div>
                        </>
                    ) : userRole === 'warden' ? (
                        <>
                            <div className="info-box" style={{ borderTopColor: 'var(--neon-cyan)' }}>
                                <p>Hostel Occupancy</p>
                                <h2 className="big-text" style={{ color: 'var(--neon-cyan)' }}>85%</h2>
                                <p style={{ marginTop: '0.5rem', color: 'var(--neon-cyan)', fontSize: '0.8rem' }}>Current Residents</p>
                            </div>
                            <div className="info-box" style={{ borderTopColor: 'var(--neon-purple)' }}>
                                <p>Maintenance Tasks</p>
                                <h2 className="big-text" style={{ color: 'var(--neon-purple)' }}>12</h2>
                                <p style={{ marginTop: '0.5rem', color: 'var(--neon-purple)', fontSize: '0.8rem' }}>Pending Requests</p>
                            </div>
                        </>
                    ) : (
                        <div className="info-box" style={{ borderTopColor: 'var(--neon-purple)' }}>
                            <p>System Status</p>
                            <h2 className="big-text" style={{ color: 'var(--neon-purple)' }}>{userRole === 'admin' ? 'Superuser' : 'Faculty'}</h2>
                            <p style={{ marginTop: '0.5rem', color: 'var(--neon-purple)', fontSize: '0.8rem' }}>Access Level: High</p>
                        </div>
                    )}
                </div>

                {/* --- QUICK ACTIONS GRID --- */}
                <h3 className="section-subtitle">QUICK ACTIONS</h3>
                <div className="dashboard-grid">
                    {features.map((feature, idx) => (
                        <motion.div 
                            key={idx}
                            whileHover={{ scale: 1.03, translateY: -5 }}
                            whileTap={{ scale: 0.98 }}
                            className="feature-card aesthetic-card"
                            onClick={() => navigate(feature.path)}
                            style={{ borderTop: `3px solid ${feature.color}` }}
                        >
                            <div className="card-icon" style={{ color: feature.color }}>{React.cloneElement(feature.icon, { size: 32 })}</div>
                            <h4>{feature.name}</h4>
                            <p>{feature.desc}</p>
                        </motion.div>
                    ))}
                </div>

                <div className="info-box wide">
                    <div className="dashboard-controls" style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem', flexWrap: 'wrap', gap: '2rem'}}>
                        <h3 className="glow-label" style={{ fontSize: '1.3rem', margin: 0 }}>Recent Activity Logs</h3>
                        <div className="filters" style={{display: 'flex', gap: '1rem'}}>
                            <div style={{ position: 'relative' }}>
                                <Search size={18} style={{ position: 'absolute', left: '15px', top: '50%', transform: 'translateY(-50%)', color: 'rgba(255,255,255,0.3)' }} />
                                <input 
                                    type="text" 
                                    placeholder="Search logs..."
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="aesthetic-input"
                                    style={{ paddingLeft: '3rem', width: '250px' }}
                                />
                            </div>
                            <select 
                                value={filterType}
                                onChange={(e) => setFilterType(e.target.value)}
                                className="aesthetic-input"
                                style={{ width: '180px' }}
                            >
                                <option value="all">All Types</option>
                                {userRole === 'warden' ? (
                                    <>
                                        <option value="gate">Gate Pass</option>
                                        <option value="leave">Hostel Leave</option>
                                        <option value="hostel">Maintenance</option>
                                    </>
                                ) : (
                                    <>
                                        <option value="gate">Gate Pass</option>
                                        <option value="internship">Internship</option>
                                        <option value="project">Project</option>
                                        <option value="event">Event</option>
                                        <option value="duty_leave">Duty Leave</option>
                                        <option value="document">Document</option>
                                    </>
                                )}
                            </select>
                        </div>
                    </div>

                    {loading ? (
                        <div className="loading-state">Synchronizing...</div>
                    ) : (
                        <div className="request-list">
                            {filteredRequests.length > 0 ? filteredRequests.map(req => (
                                <motion.div 
                                    key={req._id} 
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    className="request-item"
                                    style={{ 
                                        borderLeftColor: req.status === 'pending' ? 'var(--neon-purple)' : 
                                                        req.status === 'approved' ? 'var(--neon-cyan)' : 'var(--neon-pink)',
                                        background: 'rgba(255,255,255,0.02)'
                                    }}
                                >
                                    <div className="req-info">
                                        <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '0.3rem' }}>
                                            <span className="req-type" style={{ 
                                                background: req.type === 'gate' ? 'rgba(0, 242, 255, 0.1)' : 
                                                           req.type === 'hostel' ? 'rgba(255, 0, 122, 0.1)' : 'rgba(157, 0, 255, 0.1)',
                                                color: req.type === 'gate' ? 'var(--neon-cyan)' : 
                                                       req.type === 'hostel' ? 'var(--neon-pink)' : 'var(--neon-purple)',
                                                border: '1px solid currentColor',
                                                padding: '0.1rem 0.5rem',
                                                fontSize: '0.7rem',
                                                borderRadius: '2px'
                                            }}>{req.type?.toUpperCase() || 'REQUEST'}</span>
                                            <span className="req-user" style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.75rem' }}>
                                                {req.userId?.name?.toUpperCase() || 'AGENT'} • {new Date(req.createdAt).toLocaleDateString()}
                                            </span>
                                        </div>
                                        <h3 className="req-title" style={{ color: '#fff', fontSize: '1.1rem' }}>{req.title}</h3>
                                        <p style={{ color: 'rgba(255,255,255,0.5)', marginTop: '0.3rem', fontSize: '0.85rem' }}>{req.description}</p>
                                    </div>
                                    <div className="req-actions" style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
                                        {userRole !== 'student' && req.status === 'pending' ? (
                                            <>
                                                <button 
                                                    className="status-pill approved" 
                                                    onClick={() => handleAction(req._id, 'approved')}
                                                    style={{ cursor: 'pointer', background: 'var(--neon-cyan)', color: '#000', fontWeight: 'bold', padding: '0.4rem 1rem', borderRadius: '4px', border: 'none' }}
                                                >APPROVE</button>
                                                <button 
                                                    className="status-pill rejected" 
                                                    onClick={() => handleAction(req._id, 'rejected')}
                                                    style={{ cursor: 'pointer', border: '1px solid var(--neon-pink)', color: 'var(--neon-pink)', background: 'transparent', padding: '0.4rem 1rem', borderRadius: '4px' }}
                                                >REJECT</button>
                                            </>
                                        ) : (
                                            <span className={`status-pill ${req.status || 'pending'}`} style={{
                                                borderColor: req.status === 'approved' ? 'var(--neon-cyan)' : 'var(--neon-pink)',
                                                color: req.status === 'approved' ? 'var(--neon-cyan)' : 'var(--neon-pink)',
                                                padding: '0.3rem 0.8rem',
                                                fontSize: '0.8rem',
                                                border: '1px solid currentColor',
                                                borderRadius: '4px'
                                            }}>{(req.status || 'pending').toUpperCase()}</span>
                                        )}
                                    </div>
                                </motion.div>
                            )) : (
                                <div className="empty-state" style={{ color: 'rgba(255,255,255,0.2)', textAlign: 'center', padding: '2rem' }}>No recent activity found.</div>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Dashboard;