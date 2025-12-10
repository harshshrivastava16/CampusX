import express from 'express'
import Notification from '../models/Notification.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get notifications by user
router.get('/:userId', authenticateToken, async (req, res) => {
  try {
    const notifications = await Notification.find({ user: req.params.userId }).sort({ createdAt: -1 })
    res.json(notifications)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create a new notification
router.post('/', authenticateToken, async (req, res) => {
  try {
    const notification = new Notification(req.body)
    const savedNotification = await notification.save()
    res.status(201).json(savedNotification)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Mark notification as read
router.put('/:id/read', authenticateToken, async (req, res) => {
  try {
    const notification = await Notification.findByIdAndUpdate(req.params.id, { read: true }, { new: true })
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }
    res.json(notification)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete a notification
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const notification = await Notification.findByIdAndDelete(req.params.id)
    if (!notification) {
      return res.status(404).json({ message: 'Notification not found' })
    }
    res.json({ message: 'Notification deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
