import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { 
    LayoutDashboard, UserCheck, Book, Calendar, 
    Trophy, Send, CreditCard, Cpu, Bell, LogOut,
    Users, Shield, Info, FileText, Briefcase, Star, MessageSquare
} from 'lucide-react';
import './Sidebar.css';

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const userRole = localStorage.getItem("userRole") || "student";

    const getMenuItems = () => {
        if (userRole === 'warden') {
            return [
                { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
                { name: 'Hostel Records', icon: <Shield size={20} />, path: '/warden' },
                { name: 'Leave Requests', icon: <Send size={20} />, path: '/request' },
                { name: 'Hostel Notices', icon: <Bell size={20} />, path: '/notice' },
            ];
        }

        if (userRole === 'admin') {
            return [
                { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
                { name: 'System Admin', icon: <Shield size={20} />, path: '/admin' },
                { name: 'User Control', icon: <Users size={20} />, path: '/admin' },
                { name: 'Requests', icon: <Send size={20} />, path: '/request' },
                { name: 'Notices', icon: <Bell size={20} />, path: '/notice' },
            ];
        }

        if (userRole === 'faculty') {
            return [
                { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
                { name: 'Academic Terminal', icon: <UserCheck size={20} />, path: '/online-attendance' },
                { name: 'Course Control', icon: <Book size={20} />, path: '/syllabus' },
                { name: 'Faculty Registry', icon: <Users size={20} />, path: '/faculty-list' },
                { name: 'Global Notices', icon: <Bell size={20} />, path: '/notice' },
            ];
        }

        const baseItems = [
            { name: 'Dashboard', icon: <LayoutDashboard size={20} />, path: '/dashboard' },
            { name: 'AI Assistant', icon: <Cpu size={20} />, path: '/ai' },
            { name: 'Feedback', icon: <MessageSquare size={20} />, path: '/feedback' },
            { name: 'Attendance', icon: <UserCheck size={20} />, path: '/attendance' },
            { name: 'Courses', icon: <Book size={20} />, path: '/syllabus' },
            { name: 'Exams', icon: <Calendar size={20} />, path: '/exams' },
            { name: 'Results', icon: <Trophy size={20} />, path: '/results' },
            { name: 'Requests', icon: <Send size={20} />, path: '/request' },
            { name: 'Finance', icon: <CreditCard size={20} />, path: '/fees' },
            { name: 'Notices', icon: <Bell size={20} />, path: '/notice' },
        ];

        if (userRole === 'admin') {
            baseItems.push({ name: 'Admin', icon: <Shield size={20} />, path: '/admin' });
        } else if (userRole === 'faculty') {
            baseItems.push({ name: 'Faculty', icon: <Users size={20} />, path: '/faculty-list' });
        }

        return baseItems;
    };

    const menuItems = getMenuItems();

    const handleLogout = () => {
        localStorage.clear();
        navigate('/');
    };

    return (
        <div className="sidebar-container">
            <h2 className="sidebar-logo" onClick={() => navigate('/dashboard')}>
                UNI<span>ACCESS</span>
            </h2>
            <div className="sidebar-menu">
                {menuItems.map((item, index) => (
                    <button 
                        key={index} 
                        className={`sidebar-btn ${location.pathname === item.path ? 'active' : ''}`}
                        onClick={() => navigate(item.path)}
                    >
                        {item.icon} <span>{item.name.toUpperCase()}</span>
                    </button>
                ))}
                <div className="sidebar-footer">
                    <button className="sidebar-btn logout-btn" onClick={handleLogout}>
                        <LogOut size={20} /> <span>LOGOUT</span>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
