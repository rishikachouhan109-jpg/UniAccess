import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { motion, AnimatePresence } from 'framer-motion';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { ChevronLeft, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, UserCheck, Clock, CheckCircle } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Attendance = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userRole = localStorage.getItem("userRole") || "student";
    const [attendanceData, setAttendanceData] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSubject, setSelectedSubject] = useState(null);

    useEffect(() => {
        if (!token) {
            navigate('/');
        } else {
            fetchAttendance();
        }
    }, [token, navigate]);

    const fetchAttendance = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/attendance', {
                headers: { 'x-auth-token': token }
            });
            
            let data = Array.isArray(res.data) ? res.data : [];
            
            // If no data, provide dummy data
            if (data.length === 0) {
                data = [
                    { subject: 'Natural Language Processing', status: 'Present', date: '2026-04-01' },
                    { subject: 'Natural Language Processing', status: 'Present', date: '2026-04-02' },
                    { subject: 'Natural Language Processing', status: 'Absent', date: '2026-04-03' },
                    { subject: 'Automata and Compiler Design', status: 'Present', date: '2026-04-01' },
                    { subject: 'Automata and Compiler Design', status: 'Present', date: '2026-04-02' },
                    { subject: 'Introduction to Data Science', status: 'Present', date: '2026-04-01' },
                    { subject: 'Software Engineering', status: 'Absent', date: '2026-04-01' },
                ];
            }

            // Process data for charts
            const subjects = [...new Set(data.map(item => item.subject))];
            const processed = subjects.map(sub => {
                const subLogs = data.filter(item => item.subject === sub);
                const attended = subLogs.filter(item => item.status === 'Present').length;
                const total = subLogs.length;
                const percentage = total > 0 ? Math.round((attended / total) * 100) : 0;
                return {
                    subject: sub,
                    percentage,
                    attended,
                    total,
                    status: percentage >= 75 ? 'On Track' : 'Low',
                    logs: subLogs
                };
            });
            setAttendanceData(processed);
        } catch (err) {
            console.error("❌ Attendance Fetch Error:", err);
            // Fallback dummy data
            const dummyData = [
                { subject: 'Natural Language Processing', percentage: 85, attended: 17, total: 20, status: 'On Track' },
                { subject: 'Automata and Compiler Design', percentage: 70, attended: 14, total: 20, status: 'Low' },
                { subject: 'Introduction to Data Science', percentage: 90, attended: 18, total: 20, status: 'On Track' },
                { subject: 'Software Engineering', percentage: 75, attended: 15, total: 20, status: 'On Track' },
                { subject: 'Japanese', percentage: 65, attended: 13, total: 20, status: 'Low' },
            ];
            setAttendanceData(dummyData);
        } finally {
            setLoading(false);
        }
    };

    const COLORS = ['#00f2ff', '#9d00ff', '#ff007a', '#f4ff00', '#00ff00'];

    const totalStats = attendanceData.reduce((acc, curr) => {
        acc.attended += curr.attended;
        acc.total += curr.total;
        return acc;
    }, { attended: 0, total: 0 });

    const overallPercentage = totalStats.total > 0 
        ? Math.round((totalStats.attended / totalStats.total) * 100) 
        : 0;

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">ATTENDANCE <span className="neon-text">TRACKER</span></h1>
                    <p>Monitor your academic presence and consistency.</p>
                </header>

                {loading ? (
                    <div className="loading-state">SYNCHRONIZING ATTENDANCE DATA...</div>
                ) : (
                    <>
                        <div className="stats-row">
                            <div className="info-box">
                                <p>TOTAL ATTENDANCE</p>
                                <h2 className="big-text" style={{ color: overallPercentage >= 75 ? 'var(--neon-cyan)' : 'var(--neon-pink)' }}>
                                    {overallPercentage}%
                                </h2>
                            </div>
                            <div className="info-box" style={{borderTopColor: 'var(--neon-cyan)'}}>
                                <p>CLASSES ATTENDED</p>
                                <h2 className="big-text" style={{background: 'linear-gradient(to bottom, #fff, var(--neon-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>
                                    {totalStats.attended}/{totalStats.total}
                                </h2>
                            </div>
                        </div>

                        <div className="info-box wide aesthetic-card">
                            <h3 className="glow-label">SUBJECT-WISE ANALYSIS</h3>
                            <div style={{ width: '100%', height: 300, marginTop: '2rem' }}>
                                <ResponsiveContainer>
                                    <BarChart data={attendanceData}>
                                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" />
                                        <XAxis dataKey="subject" stroke="var(--text-silver)" />
                                        <YAxis stroke="var(--text-silver)" />
                                        <Tooltip 
                                            contentStyle={{ background: 'var(--cyber-dark)', border: '1px solid var(--neon-cyan)', color: '#fff' }}
                                            itemStyle={{ color: 'var(--neon-cyan)' }}
                                        />
                                        <Bar dataKey="percentage" radius={[5, 5, 0, 0]}>
                                            {attendanceData.map((entry, index) => (
                                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                            ))}
                                        </Bar>
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        <div className="dashboard-grid">
                            <div className="info-box wide aesthetic-card" style={{ flex: 1.5 }}>
                                <h3 className="glow-label">SUBJECT-WISE CARDS</h3>
                                <div className="request-list" style={{ marginTop: '1rem', display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '1rem' }}>
                                    {attendanceData.map((subject, idx) => (
                                        <motion.div 
                                            key={idx}
                                            whileHover={{ scale: 1.02, translateY: -2 }}
                                            className="aesthetic-card"
                                            onClick={() => setSelectedSubject(selectedSubject === idx ? null : idx)}
                                            style={{ borderTop: `3px solid ${COLORS[idx % COLORS.length]}`, cursor: 'pointer', margin: 0 }}
                                        >
                                            <h4 style={{ color: COLORS[idx % COLORS.length] }}>{subject.subject}</h4>
                                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                                                <span className="big-text" style={{ fontSize: '1.8rem', background: `linear-gradient(to bottom, #fff, ${COLORS[idx % COLORS.length]})`, WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
                                                    {subject.percentage}%
                                                </span>
                                                <span className="role-badge" style={{ color: COLORS[idx % COLORS.length], borderColor: COLORS[idx % COLORS.length], background: `${COLORS[idx % COLORS.length]}11`, fontSize: '0.6rem' }}>
                                                    {subject.status}
                                                </span>
                                            </div>
                                            <AnimatePresence>
                                                {selectedSubject === idx && (
                                                    <motion.div 
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        style={{ marginTop: '1rem', padding: '0.5rem', background: 'rgba(255,255,255,0.02)', borderRadius: '5px' }}
                                                    >
                                                        <p style={{ fontSize: '0.7rem' }}>ATTENDED: {subject.attended}</p>
                                                        <p style={{ fontSize: '0.7rem' }}>TOTAL CLASSES: {subject.total}</p>
                                                        <div style={{ height: '3px', background: 'rgba(255,255,255,0.1)', marginTop: '0.5rem', borderRadius: '2px' }}>
                                                            <div style={{ height: '100%', width: `${subject.percentage}%`, background: COLORS[idx % COLORS.length], borderRadius: '2px' }}></div>
                                                        </div>
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </motion.div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Attendance;