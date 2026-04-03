import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Book, ChevronLeft, LayoutDashboard, Calendar, FileText, Send, Cpu, Bell, LogOut, UserCheck, Trophy, CreditCard, Download, ExternalLink } from 'lucide-react';
import Sidebar from '../components/Sidebar';
import './Dashboard.css';

export default function Syllabus() {
    const navigate = useNavigate();
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const syllabusData = [
        {
            subject: "Artificial Intelligence",
            id: "CS-AI-401",
            units: [
                { title: "Unit 1: Introduction", topics: ["AI Problems", "State Space Search", "BFS/DFS", "Heuristic Search"], resources: ["PDF Notes", "Video Lecture"] },
                { title: "Unit 2: Knowledge Representation", topics: ["Propositional Logic", "First Order Logic", "Resolution", "Semantic Nets"], resources: ["Unit 2 Slides"] },
                { title: "Unit 3: Probabilistic Reasoning", topics: ["Probability Theory", "Bayes Theorem", "Bayesian Networks"], resources: ["Solved Problems"] },
                { title: "Unit 4: Learning", topics: ["Decision Trees", "Neural Networks basics", "Genetic Algorithms"], resources: ["Implementation Guide"] },
                { title: "Unit 5: Advanced Topics", topics: ["NLP", "Robotics", "Expert Systems basics"], resources: ["Future of AI Doc"] }
            ],
            color: 'var(--neon-cyan)',
            progress: 85
        },
        {
            subject: "Machine Learning",
            id: "CS-ML-402",
            units: [
                { title: "Unit 1: Fundamentals", topics: ["Supervised vs Unsupervised", "Bias-Variance tradeoff"], resources: ["Intro PDF"] },
                { title: "Unit 2: Regression", topics: ["Linear Regression", "Polynomial Regression", "Regularization"], resources: ["Maths Ref"] },
                { title: "Unit 3: Classification", topics: ["Logistic Regression", "SVM", "KNN", "Random Forest"], resources: ["Code Samples"] },
                { title: "Unit 4: Clustering", topics: ["K-Means", "Hierarchical Clustering", "PCA"], resources: ["Algorithm Analysis"] },
                { title: "Unit 5: Deep Learning Intro", topics: ["CNN basics", "RNN basics", "Optimization"], resources: ["Neural Grid Link"] }
            ],
            color: 'var(--neon-purple)',
            progress: 60
        },
        {
            subject: "Operating Systems",
            id: "CS-OS-403",
            units: [
                { title: "Unit 1: Processes", topics: ["Process states", "Scheduling", "Threads"], resources: ["Lecture Notes"] },
                { title: "Unit 2: Deadlocks", topics: ["Prevention", "Avoidance", "Bankers Algorithm"], resources: ["Unit 2 Doc"] },
                { title: "Unit 3: Memory", topics: ["Memory Management", "Paging", "Segmentation", "Virtual Memory"], resources: ["Visual Guide"] },
                { title: "Unit 4: Storage", topics: ["Disk scheduling", "Directory structure"], resources: ["Storage PDF"] },
                { title: "Unit 5: Security", topics: ["Protection mechanisms", "Encryption"], resources: ["Security Brief"] }
            ],
            color: 'var(--neon-pink)',
            progress: 45
        }
    ];

    return (
        <div className="dashboard-container">
            <Sidebar />

            <div className="main-content-simple">
                <header>
                    <button onClick={() => navigate('/dashboard')} className="back-btn" style={{marginBottom: '2rem', background: 'transparent', border: '1px solid var(--neon-cyan)', color: 'var(--neon-cyan)', padding: '0.6rem 1.2rem', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.5rem', fontFamily: 'Orbitron', fontSize: '0.8rem', fontWeight: 'bold'}}>
                        <ChevronLeft size={18} /> BACK TO DASHBOARD
                    </button>
                    <h1 className="main-title">COURSE <span className="neon-text">SYLLABUS</span></h1>
                    <p>Explore your academic roadmap and resources.</p>
                </header>

                <div className="dashboard-grid" style={{ marginTop: '3rem' }}>
                    {syllabusData.map((course, index) => (
                        <motion.div 
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="info-box wide aesthetic-card"
                            style={{ borderTop: `3px solid ${course.color}` }}
                        >
                            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '2rem' }}>
                                <div>
                                    <span className="req-type" style={{ background: course.color, color: '#000' }}>{course.id}</span>
                                    <h2 style={{ color: '#fff', fontSize: '1.8rem', marginTop: '0.5rem' }}>{course.subject.toUpperCase()}</h2>
                                </div>
                                <div style={{ textAlign: 'right' }}>
                                    <p style={{ color: 'var(--text-silver)', fontSize: '0.8rem' }}>MASTERY: {course.progress}%</p>
                                    <div style={{ width: '100px', height: '4px', background: 'rgba(255,255,255,0.1)', borderRadius: '2px', marginTop: '0.5rem' }}>
                                        <div style={{ width: `${course.progress}%`, height: '100%', background: course.color, borderRadius: '2px' }}></div>
                                    </div>
                                </div>
                            </div>

                            <div className="unit-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '1.5rem' }}>
                                {course.units.map((unit, uIdx) => (
                                    <div key={uIdx} style={{ background: 'rgba(255,255,255,0.02)', padding: '1.5rem', borderRadius: '10px', border: '1px solid rgba(255,255,255,0.05)' }}>
                                        <h4 style={{ color: course.color, marginBottom: '1rem' }}>{unit.title}</h4>
                                        <ul style={{ listStyle: 'none', padding: 0, margin: 0 }}>
                                            {unit.topics.map((topic, tIdx) => (
                                                <li key={tIdx} style={{ fontSize: '0.85rem', color: 'var(--text-silver)', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                                    <div style={{ width: '4px', height: '4px', background: course.color, borderRadius: '50%' }}></div>
                                                    {topic}
                                                </li>
                                            ))}
                                        </ul>
                                        <div style={{ marginTop: '1.5rem', display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                                            {unit.resources.map((res, rIdx) => (
                                                <span key={rIdx} className="status-pill approved" style={{ fontSize: '0.6rem', padding: '0.3rem 0.6rem', borderColor: course.color, color: course.color, background: 'transparent', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                                                    <Download size={10} /> {res.toUpperCase()}
                                                </span>
                                            ))}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <button className="glow-submit-btn" style={{ marginTop: '2rem', width: '100%', padding: '1rem', background: course.color, color: '#000' }}>
                                <ExternalLink size={18} style={{ marginRight: '10px' }} /> ACCESS FULL RESEARCH MATRIX
                            </button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </div>
    );
}