import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { ChevronLeft, Award, TrendingUp, Download, LayoutDashboard, Calendar, Send, Cpu, Bell, LogOut, FileText, Trophy, Book, UserCheck, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Results = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const [results, setResults] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedSemester, setSelectedSemester] = useState(null);

    useEffect(() => {
        if (!token) {
            navigate('/');
        } else {
            fetchResults();
        }
    }, [token, navigate]);

    const fetchResults = async () => {
        try {
            setLoading(true);
            const res = await axios.get('http://127.0.0.1:5000/api/results', {
                headers: { 'x-auth-token': token }
            });
            let data = Array.isArray(res.data) ? res.data : [];
            
            if (data.length === 0) {
                data = [
                    { semester: 'Semester 1', gpa: 8.5, subjects: [{ name: 'Math I', score: 82 }, { name: 'Physics', score: 88 }] },
                    { semester: 'Semester 2', gpa: 8.9, subjects: [{ name: 'Math II', score: 90 }, { name: 'Programming', score: 92 }] },
                    { semester: 'Semester 3', gpa: 9.2, subjects: [{ name: 'Data Structures', score: 95 }, { name: 'Electronics', score: 85 }] },
                ];
            }
            setResults(data);
        } catch (err) {
            console.error("❌ Results Fetch Error:", err);
            const dummyResults = [
                { semester: 'Semester 1', gpa: 8.5, subjects: [{ name: 'Math I', score: 82 }, { name: 'Physics', score: 88 }] },
                { semester: 'Semester 2', gpa: 8.9, subjects: [{ name: 'Math II', score: 90 }, { name: 'Programming', score: 92 }] },
            ];
            setResults(dummyResults);
        } finally {
            setLoading(false);
        }
    };

    const overallGPA = results.length > 0 
        ? (results.reduce((acc, curr) => acc + curr.gpa, 0) / results.length).toFixed(2)
        : "0.00";

    const pieData = [
        { name: 'Completed', value: results.length * 25 },
        { name: 'Remaining', value: Math.max(0, 100 - (results.length * 25)) },
    ];
    const COLORS = ['var(--neon-cyan)', 'rgba(255,255,255,0.05)'];

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">ACADEMIC <span className="neon-text">RESULTS</span></h1>
                    <p>Track your semester performance and GPA archives.</p>
                </header>

                {loading ? (
                    <div className="loading-state">DECRYPTING ARCHIVES...</div>
                ) : (
                    <>
                        <div className="stats-row" style={{marginTop: '3rem'}}>
                            <div className="info-box">
                                <p>CUMULATIVE CGPA</p>
                                <h2 className="big-text">{overallGPA}</h2>
                            </div>
                            <div className="info-box" style={{borderTopColor: 'var(--neon-yellow)'}}>
                                <p>RANK IN BATCH</p>
                                <h2 className="big-text" style={{background: 'linear-gradient(to bottom, #fff, var(--neon-yellow))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>#12</h2>
                            </div>
                        </div>

                        <div className="dashboard-grid">
                            <div className="info-box wide aesthetic-card" style={{ flex: 2 }}>
                                <h3 className="glow-label">SEMESTER BREAKDOWN</h3>
                                <div className="request-list">
                                    {results.length === 0 ? (
                                        <div className="empty-state">NO ARCHIVES FOUND.</div>
                                    ) : results.map((res, idx) => (
                                        <div key={idx} style={{ marginBottom: '1rem' }}>
                                            <motion.div 
                                                whileHover={{ x: 10 }}
                                                className="request-item"
                                                style={{ borderLeftColor: idx % 2 === 0 ? 'var(--neon-cyan)' : 'var(--neon-purple)', cursor: 'pointer' }}
                                                onClick={() => setSelectedSemester(selectedSemester === idx ? null : idx)}
                                            >
                                                <div className="req-info">
                                                    <h4 className="req-title">{res.semester}</h4>
                                                    <p style={{ color: 'var(--neon-cyan)', fontWeight: 'bold' }}>GPA: {res.gpa}</p>
                                                </div>
                                                <div style={{ display: 'flex', gap: '1rem' }}>
                                                    <button className="role-badge" style={{ borderColor: 'var(--neon-cyan)', color: 'var(--neon-cyan)', background: 'transparent', cursor: 'pointer' }}>
                                                        <Download size={14} style={{ marginRight: '5px' }} /> MARKSHEET
                                                    </button>
                                                </div>
                                            </motion.div>
                                            <AnimatePresence>
                                                {selectedSemester === idx && (
                                                    <motion.div 
                                                        initial={{ height: 0, opacity: 0 }}
                                                        animate={{ height: 'auto', opacity: 1 }}
                                                        exit={{ height: 0, opacity: 0 }}
                                                        style={{ overflow: 'hidden', padding: '1rem', background: 'rgba(255,255,255,0.02)', borderRadius: '10px', marginTop: '0.5rem' }}
                                                    >
                                                        <h5 style={{ color: 'var(--neon-purple)', marginBottom: '0.5rem' }}>SUBJECT SCORES:</h5>
                                                        {res.subjects && res.subjects.map((s, i) => (
                                                            <div key={i} style={{ display: 'flex', justifyContent: 'space-between', padding: '0.3rem 0', borderBottom: '1px solid rgba(255,255,255,0.1)' }}>
                                                                <span>{s.name}</span>
                                                                <span style={{ color: 'var(--neon-cyan)' }}>{s.score}/100</span>
                                                            </div>
                                                        ))}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="info-box aesthetic-card" style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
                                <h3 className="glow-label">DEGREE COMPLETION</h3>
                                <div style={{ width: '100%', height: 250 }}>
                                    <ResponsiveContainer>
                                        <PieChart>
                                            <Pie
                                                data={pieData}
                                                cx="50%"
                                                cy="50%"
                                                innerRadius={60}
                                                outerRadius={80}
                                                paddingAngle={5}
                                                dataKey="value"
                                            >
                                                {pieData.map((entry, index) => (
                                                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                                                ))}
                                            </Pie>
                                            <Tooltip />
                                        </PieChart>
                                    </ResponsiveContainer>
                                </div>
                                <div style={{ textAlign: 'center', marginTop: '1rem' }}>
                                    <h2 style={{ color: 'var(--neon-cyan)' }}>{pieData[0].value}%</h2>
                                    <p style={{ fontSize: '0.8rem', color: 'var(--text-silver)' }}>CREDITS EARNED</p>
                                </div>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default Results;