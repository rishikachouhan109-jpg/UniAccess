import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Book, GraduationCap, MapPin, Calendar, ChevronLeft, LayoutDashboard, Send, Cpu, Bell, LogOut, UserCheck, Trophy, CreditCard } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Profile = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");
    const userName = localStorage.getItem("userName") || "Student Name";
    const userRole = localStorage.getItem("userRole") || "student";

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [profileData] = useState({
        name: userName,
        enrollment: '0101CS221001',
        email: 'student@uniaccess.edu',
        phone: '+91 99887 76655',
        course: 'B.Tech CSE (AI & ML)',
        semester: '4th Semester',
        batch: '2022-2026',
        address: 'Hostel A, Room 201, University Campus'
    });

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">MY <span className="neon-text">PROFILE</span></h1>
                    <p>Manage your personal and academic information.</p>
                </header>

                <div className="info-box wide aesthetic-card" style={{ marginTop: '2rem' }}>
                    <div className="profile-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem', padding: '1rem' }}>
                        <div className="profile-section">
                            <h3 className="glow-label" style={{ marginBottom: '1.5rem' }}>Personal Details</h3>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <User size={20} color="var(--neon-cyan)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Full Name</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.name}</p>
                                </div>
                            </div>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Mail size={20} color="var(--neon-purple)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Email Address</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.email}</p>
                                </div>
                            </div>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Phone size={20} color="var(--neon-pink)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Phone Number</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.phone}</p>
                                </div>
                            </div>
                        </div>

                        <div className="profile-section">
                            <h3 className="glow-label" style={{ marginBottom: '1.5rem' }}>Academic Details</h3>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <GraduationCap size={20} color="var(--neon-yellow)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Enrollment No.</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.enrollment}</p>
                                </div>
                            </div>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Book size={20} color="var(--neon-cyan)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Course & Branch</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.course}</p>
                                </div>
                            </div>
                            <div className="detail-item" style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <Calendar size={20} color="var(--neon-purple)" />
                                <div>
                                    <p style={{ color: 'rgba(255,255,255,0.4)', fontSize: '0.8rem' }}>Semester / Batch</p>
                                    <p style={{ fontWeight: '600' }}>{profileData.semester} / {profileData.batch}</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
