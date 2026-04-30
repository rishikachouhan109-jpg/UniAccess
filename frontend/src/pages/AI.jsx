import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, Bot, User, Sparkles, ChevronLeft, BookOpen, MessageSquare, Zap, Terminal, Shield, Cpu, Trash2, Copy, Check, Info, LayoutDashboard, UserCheck, Book, Calendar, Trophy, CreditCard, Bell, LogOut } from 'lucide-react';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import Sidebar from '../components/Sidebar';
import './AI.css';

const AIBot = () => {
    const [messages, setMessages] = useState([
        { role: 'assistant', content: 'Hello! I am your AI Assistant. How can I help you with your studies today?' }
    ]);
    const [input, setInput] = useState('');
    const [mode, setMode] = useState('general'); // 'general' or 'study'
    const [isTyping, setIsTyping] = useState(false);
    const [copiedIndex, setCopiedIndex] = useState(null);
    const messagesEndRef = useRef(null);
    const navigate = useNavigate();

    const userName = localStorage.getItem("userName") || "User";
    const token = localStorage.getItem("token");

    useEffect(() => {
        if (!token) {
            navigate('/');
        }
    }, [token, navigate]);

    const suggestions = mode === 'general' ? [
        "Tell me about university clubs",
        "How do I apply for a gate pass?",
        "When are the exams?"
    ] : [
        "Syllabus for Natural Language Processing",
        "Important topics in Automata and Compiler Design",
        "Introduction to Data Science unit 1 summary",
        "Software Engineering practice questions"
    ];

    // Auto-scroll to bottom
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };

    useEffect(scrollToBottom, [messages]);

    const handleSendMessage = async (textInput) => {
        const textToSend = typeof textInput === 'string' ? textInput : input;
        if (!textToSend.trim()) return;

        const userMsg = { role: 'user', content: textToSend };
        setMessages(prev => [...prev, userMsg]);
        setInput('');
        setIsTyping(true);

        try {
            const res = await axios.post(`http://127.0.0.1:5000/api/ai/chat`, {
                prompt: textToSend,
                mode: mode,
                userId: localStorage.getItem("userId")
            }, {
                headers: { 'x-auth-token': token },
                timeout: 30000
            });

            if (res.data && res.data.answer) {
                setMessages(prev => [...prev, { role: 'assistant', content: res.data.answer }]);
            } else {
                setMessages(prev => [...prev, { role: 'assistant', content: "I encountered an issue processing that. Could you try again?" }]);
            }
        } catch (err) {
            console.error("AI Fetch Error:", err);
            // Fallback for demo purposes if backend fails
            const fallbackResponse = "I'm having trouble connecting to the neural link. Please ensure the backend server is running on port 5000.";
            setMessages(prev => [...prev, { role: 'assistant', content: fallbackResponse }]);
        } finally {
            setIsTyping(false);
        }
    };

    const clearChat = () => {
        if (window.confirm("Clear chat history?")) {
            setMessages([{ role: 'assistant', content: 'Chat history cleared. How else can I help?' }]);
        }
    };

    const copyToClipboard = (text, index) => {
        navigator.clipboard.writeText(text);
        setCopiedIndex(index);
        setTimeout(() => setCopiedIndex(null), 2000);
    };

    return (
        <div className="AI-page-wrapper">
            <Sidebar />

            <div className="cyber-layout">
                <header className="AI-header-cyber">
                    <div className="header-left">
                        <button onClick={() => navigate('/dashboard')} className="cyber-back-btn">
                            <ChevronLeft size={18} /> <span>DASHBOARD</span>
                        </button>
                    </div>

                    <div className="AI-title-cyber">
                        <Cpu className="cyber-icon" />
                        <h1>AI <span className="neon-cyan">ASSISTANT</span></h1>
                    </div>

                    <div className="header-right">
                        <button className="icon-action-btn clear-btn" onClick={clearChat} title="Clear Chat">
                            <Trash2 size={18} />
                        </button>
                    </div>
                </header>

                <main className="cyber-chat-container">
                    <div className="messages-window-cyber">
                        <AnimatePresence>
                            {messages.map((msg, index) => (
                                <motion.div
                                    key={index}
                                    initial={{ opacity: 0, x: msg.role === 'assistant' ? -20 : 20 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`cyber-msg ${msg.role}`}
                                >
                                    <div className="cyber-avatar">
                                        {msg.role === 'assistant' ? <Bot size={20} /> : <User size={20} />}
                                    </div>
                                    <div className="cyber-text-wrapper">
                                        <div className="msg-header-row">
                                            <span className="msg-header">
                                                {msg.role === 'assistant' ? 'AI Assistant' : userName}
                                            </span>
                                            {msg.role === 'assistant' && (
                                                <button
                                                    className="copy-msg-btn"
                                                    onClick={() => copyToClipboard(msg.content, index)}
                                                >
                                                    {copiedIndex === index ? <Check size={12} /> : <Copy size={12} />}
                                                </button>
                                            )}
                                        </div>
                                        <div className="cyber-text markdown-content">
                                            <ReactMarkdown remarkPlugins={[remarkGfm]}>
                                                {msg.content}
                                            </ReactMarkdown>
                                        </div>
                                    </div>
                                </motion.div>
                            ))}
                        </AnimatePresence>
                        {isTyping && (
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                className="cyber-typing"
                            >
                                <Zap className="spin-icon" size={14} /> Processing...
                            </motion.div>
                        )}
                        <div ref={messagesEndRef} />
                    </div>

                    <div className="input-container-cyber">
                        <div className="suggestions-row">
                            {suggestions.map((suggestion, idx) => (
                                <button
                                    key={idx}
                                    className="suggestion-chip"
                                    onClick={() => handleSendMessage(suggestion)}
                                >
                                    {suggestion}
                                </button>
                            ))}
                        </div>

                        <form className="cyber-input-form" onSubmit={(e) => { e.preventDefault(); handleSendMessage(); }}>
                            <div className="input-glitch-wrapper">
                                <Terminal className="input-icon" size={18} />
                                <input
                                    type="text"
                                    placeholder="Type your question..."
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                />
                                <button type="submit" className="cyber-send-btn">
                                    <Send size={20} />
                                </button>
                            </div>
                        </form>
                    </div>
                </main>
            </div>
        </div>
    );
};

export default AIBot;