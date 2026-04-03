const express = require('express');
const router = express.Router();
const aiController = require('../controller/aicontroller'); 
const authMiddleware = require('../middleware/auth');

router.post('/chat', authMiddleware, aiController.chatWithAI);

module.exports = router;