import express from 'express';
import { getAiChatReply } from '../services/ai.js';

const router = express.Router();

router.post('/message', async (req, res) => {
  const { prompt } = req.body;
  if (!prompt) return res.status(400).json({ message: 'Please provide a prompt.' });

  try {
    const reply = await getAiChatReply(prompt);
    res.json({ reply, timestamp: new Date() });
  } catch (error) {
    res.status(500).json({ message: 'Unable to generate a response right now.', error: error.message });
  }
});

router.post('/upload', (req, res) => {
  res.json({ message: 'Upload endpoint ready. Notes upload UI can be connected here in the future.' });
});

export default router;
