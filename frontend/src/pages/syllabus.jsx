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
            subject: "Natural Language Processing",
            id: "CS-NLP-401",
            units: [
                { title: "Unit 1: Introduction", topics: ["Language Models", "Word Embeddings", "Tokenization", "N-grams"], resources: ["NLP Basics PDF", "Video Lecture"] },
                { title: "Unit 2: Syntactic Analysis", topics: ["Part of Speech Tagging", "Dependency Parsing", "Constituency Parsing"], resources: ["Parsing Slides"] },
                { title: "Unit 3: Semantic Analysis", topics: ["Named Entity Recognition", "Word Sense Disambiguation", "Topic Modeling"], resources: ["NER Guide"] },
                { title: "Unit 4: Sequence Models", topics: ["RNNs", "LSTMs", "Transformers", "Attention Mechanism"], resources: ["Transformers Doc"] },
                { title: "Unit 5: Applications", topics: ["Machine Translation", "Question Answering", "Summarization"], resources: ["Deployment Guide"] }
            ],
            color: 'var(--neon-cyan)',
            progress: 85
        },
        {
            subject: "Automata and Compiler Design",
            id: "CS-ACD-402",
            units: [
                { title: "Unit 1: Finite Automata", topics: ["DFA", "NFA", "Regular Expressions", "Pumping Lemma"], resources: ["Automata Intro"] },
                { title: "Unit 2: Context Free Grammars", topics: ["CFG", "Pushdown Automata", "Ambiguity"], resources: ["Grammar PDF"] },
                { title: "Unit 3: Lexical & Syntax Analysis", topics: ["Lexical Analyzer", "LL Parsing", "LR Parsing"], resources: ["Compiler Construction"] },
                { title: "Unit 4: Semantic Analysis", topics: ["Syntax Directed Translation", "Symbol Tables", "Type Checking"], resources: ["Code Gen Guide"] },
                { title: "Unit 5: Code Optimization", topics: ["Data Flow Analysis", "Register Allocation", "Loop Optimization"], resources: ["Optimization Slides"] }
            ],
            color: 'var(--neon-purple)',
            progress: 60
        },
        {
            subject: "Introduction to Data Science",
            id: "CS-IDS-403",
            units: [
                { title: "Unit 1: Data Exploration", topics: ["EDA", "Data Cleaning", "Visualization", "Statistics"], resources: ["Data Prep PDF"] },
                { title: "Unit 2: Probability & Stats", topics: ["Hypothesis Testing", "Probability Distributions", "Sampling"], resources: ["Stats Ref"] },
                { title: "Unit 3: Machine Learning basics", topics: ["Linear Regression", "Logistic Regression", "Decision Trees"], resources: ["ML Models Doc"] },
                { title: "Unit 4: Big Data", topics: ["Hadoop", "Spark", "NoSQL Databases"], resources: ["Big Data Guide"] },
                { title: "Unit 5: Ethics & Visualization", topics: ["Data Ethics", "Tableau", "Power BI", "Dashboards"], resources: ["Visualization Brief"] }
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