import express from 'express'
import ChatMessage from '../models/ChatMessage.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all global chat messages
router.get('/global/messages', authenticateToken, async (req, res) => {
  try {
    const messages = await ChatMessage.find({})
      .sort({ timestamp: 1 })
      .populate('sender', 'name email')
      .limit(100) // Limit to last 100 messages for performance
    res.json(messages)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Send a new global chat message
router.post('/global/send', authenticateToken, async (req, res) => {
  try {
    const { message } = req.body
    if (!message || !message.trim()) {
      return res.status(400).json({ message: 'Message cannot be empty' })
    }
    const newMessage = new ChatMessage({
      sender: req.user.id,
      message: message.trim()
    })
    await newMessage.save()
    const populatedMessage = await ChatMessage.findById(newMessage._id).populate('sender', 'name email')
    res.status(201).json(populatedMessage)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
