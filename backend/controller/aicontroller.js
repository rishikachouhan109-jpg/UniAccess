const Groq = require("groq-sdk");
const User = require("../models/user");
const mongoose = require("mongoose");
require("dotenv").config();

const chatWithAI = async (req, res) => {
    const { prompt, mode } = req.body;
    const userId = req.user?.id || "anonymous";

    console.log("🚀 AI Assistant: Request Received");

    // Fallback Mock Responses for Demo/Invalid API
    const getMockResponse = (prompt) => {
        const lowerPrompt = prompt.toLowerCase();
        if (lowerPrompt.includes("syllabus")) return "The syllabus for your core subjects (Natural Language Processing, Automata and Compiler Design, Introduction to Data Science) is available in the Courses section. I can help you break down specific units if you'd like!";
        if (lowerPrompt.includes("exam")) return "Mid-semester exams are approaching. Focus on Units 1 and 2 for most subjects. Check the Exams tab for your personalized schedule.";
        if (lowerPrompt.includes("attendance")) return "Your current attendance is tracked automatically. Aim for above 75% to stay eligible for exams.";
        return "I am currently in power-saving mode or the API key is invalid. How else can I assist you with university information?";
    };

    try {
        if (!process.env.GROQ_API_KEY || process.env.GROQ_API_KEY.includes("YOUR_API_KEY")) {
            console.warn("⚠️ GROQ_API_KEY is missing or invalid. Using mock response.");
            return res.json({ answer: getMockResponse(prompt) });
        }

        const groq = new Groq({ apiKey: process.env.GROQ_API_KEY });

        const systemPrompt = `
            You are UniAccess AI, a helpful university assistant.
            Assist students with syllabus, exams, and campus life.
            Be professional, clear, and encouraging.
            Syllabus Info:
            - Natural Language Processing: Language Models, Word Embeddings, Transformers, Applications.
            - Automata and Compiler Design: Finite Automata, Context Free Grammars, Lexical Analysis, Code Optimization.
            - Introduction to Data Science: Data Exploration, Stats, Machine Learning, Big Data, Ethics.
        `;

        const chatCompletion = await groq.chat.completions.create({
            messages: [
                { role: "system", content: systemPrompt },
                { role: "user", content: prompt },
            ],
            model: "llama-3.3-70b-versatile",
        });

        const aiResponse = chatCompletion.choices[0]?.message?.content || "I'm not sure how to respond to that.";

        // Save to history if valid user
        if (mongoose.Types.ObjectId.isValid(userId)) {
            try {
                await User.findByIdAndUpdate(userId, {
                    $push: { 
                        chatHistory: { 
                            prompt: prompt, 
                            response: aiResponse,
                            date: new Date()
                        } 
                    }
                });
            } catch (dbErr) {
                console.error("❌ DB Save Error:", dbErr.message);
            }
        }

        res.json({ answer: aiResponse });

    } catch (error) {
        console.error("❌ AI Error:", error.message);
        res.json({ 
            answer: "I'm having trouble connecting to my brain (API). Here's a quick tip: " + getMockResponse(prompt)
        });
    }
};

module.exports = { chatWithAI };

module.exports = { chatWithAI };