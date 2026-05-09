const express = require('express');
const router = express.Router();
const { emailLimiter } = require('../middleware/rateLimit');

// MiniMax AI Assistant
router.post('/chat', emailLimiter, async (req, res) => {
  const { messages, sessionId } = req.body;
  
  if (!messages || !Array.isArray(messages)) {
    return res.status(400).json({ error: 'Invalid messages format' });
  }
  
  try {
    const response = await fetch('https://api.minimaxi.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.MINIMAX_API_KEY || process.env.MINI_MAX_API_KEY || ''}`
      },
      body: JSON.stringify({
        model: 'MiniMax-M2.7',
        messages: messages,
        stream: false
      })
    });
    
    if (!response.ok) {
      const error = await response.text();
      console.error('[MiniMax AI] API error:', error);
      return res.status(response.status).json({ error: 'AI service error' });
    }
    
    const data = await response.json();
    res.json({
      success: true,
      reply: data.choices?.[0]?.message?.content || '无回复',
      model: 'MiniMax-M2.7',
      sessionId: sessionId || 'default'
    });
  } catch (error) {
    console.error('[MiniMax AI] Request failed:', error);
    res.status(500).json({ error: 'AI service unavailable' });
  }
});

// Get AI session history (placeholder)
router.get('/sessions/:sessionId', (req, res) => {
  res.json({
    sessionId: req.params.sessionId,
    messages: [],
    createdAt: new Date().toISOString()
  });
});

module.exports = router;