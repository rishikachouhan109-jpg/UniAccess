import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CreditCard, History, AlertCircle, CheckCircle, ChevronLeft, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, UserCheck, Book, Trophy } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

const Fees = () => {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const [transactions, setTransactions] = useState([
        { id: 'TXN-9921', date: '2026-01-10', amount: '₹45,000', type: 'Semester Fee', status: 'Paid' },
        { id: 'TXN-8842', date: '2025-08-15', amount: '₹2,500', type: 'Exam Fee', status: 'Paid' },
        { id: 'TXN-7731', date: '2025-07-20', amount: '₹12,000', type: 'Hostel Fee', status: 'Paid' },
        { id: 'TXN-6654', date: '2025-06-05', amount: '₹1,500', type: 'Library Fine', status: 'Paid' },
    ]);

    const handlePayment = () => {
        const amount = prompt("Enter amount to pay (₹):");
        if (!amount) return;
        
        const confirmPay = window.confirm(`Confirm payment for ₹${amount}?`);
        if (confirmPay) {
            alert("Redirecting to Secure Gateway...");
            setTimeout(() => {
                const newTxn = {
                    id: `TXN-${Math.floor(Math.random() * 9000) + 1000}`,
                    date: new Date().toISOString().split('T')[0],
                    amount: `₹${parseInt(amount).toLocaleString()}`,
                    type: 'Online Payment',
                    status: 'Paid'
                };
                setTransactions(prev => [newTxn, ...prev]);
                alert(`Payment Successful! Transaction ID: ${newTxn.id}`);
            }, 1500);
        }
    };

    const handleRaiseTicket = () => {
        const reason = window.prompt("Enter the reason for raising a ticket:");
        if (reason) {
            const ticketId = `TKT-${Math.floor(Math.random() * 9000) + 1000}`;
            alert(`Ticket ${ticketId} raised for: "${reason}". Support team will contact you soon.`);
            
            // Add to transactions as a pending query for visual feedback
            const ticketTxn = {
                id: ticketId,
                date: new Date().toISOString().split('T')[0],
                amount: 'N/A',
                type: `Support: ${reason.substring(0, 20)}...`,
                status: 'Open'
            };
            setTransactions(prev => [ticketTxn, ...prev]);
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
                    <h1 className="main-title">FEES & <span className="neon-text">FINANCE</span></h1>
                    <p>Manage your university payments and transaction history.</p>
                </header>

                <div className="stats-row" style={{marginTop: '3rem'}}>
                    <div className="info-box">
                        <p>Pending Balance</p>
                        <h2 className="big-text">₹0.00</h2>
                    </div>
                    <div className="info-box" style={{borderTopColor: 'var(--neon-cyan)'}}>
                        <p>Total Paid (Year)</p>
                        <h2 className="big-text" style={{background: 'linear-gradient(to bottom, #fff, var(--neon-cyan))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent'}}>₹59,500</h2>
                    </div>
                </div>

                <div className="info-box wide aesthetic-card">
                    <h3 className="glow-label">Transaction History</h3>
                    <div className="request-list">
                        {transactions.map((txn, idx) => (
                            <div key={idx} className="request-item">
                                <div className="req-info">
                                    <span className="req-type" style={{ background: txn.status === 'Open' ? 'var(--neon-pink)' : 'var(--neon-cyan)', color: '#000' }}>{txn.id}</span>
                                    <h4 className="req-title">{txn.type}</h4>
                                    <p style={{ color: 'var(--text-silver)' }}>Date: {txn.date}</p>
                                </div>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '2rem' }}>
                                    <span style={{ fontSize: '1.2rem', fontWeight: 'bold', color: '#fff' }}>{txn.amount}</span>
                                    <span className={`status-pill ${txn.status === 'Paid' ? 'approved' : 'pending'}`} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                        {txn.status === 'Paid' ? <CheckCircle size={14} /> : <AlertCircle size={14} />} {txn.status}
                                    </span>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="dashboard-grid">
                    <motion.div 
                        whileHover={{ scale: 1.02 }}
                        className="feature-card aesthetic-card" 
                        style={{ borderTop: '3px solid var(--neon-purple)', cursor: 'pointer' }}
                        onClick={handlePayment}
                    >
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <CreditCard size={32} color="var(--neon-purple)" />
                            <h4>Pay Online</h4>
                        </div>
                        <p>Securely pay your semester, exam, or hostel fees using digital portals.</p>
                        <button className="glow-submit-btn" style={{ marginTop: '1rem' }}>Initiate Payment</button>
                    </motion.div>

                    <div className="feature-card aesthetic-card" style={{ borderTop: '3px solid var(--neon-yellow)', cursor: 'pointer' }} onClick={handleRaiseTicket}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
                            <AlertCircle size={32} color="var(--neon-yellow)" />
                            <h4>Payment Queries</h4>
                        </div>
                        <p>Having issues with a transaction? Raise a ticket to the accounts department.</p>
                        <button className="nav-btn" style={{ marginTop: '1rem', border: '1px solid var(--neon-yellow)', color: 'var(--neon-yellow)', textAlign: 'center', justifyContent: 'center' }}>Raise Ticket</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Fees;