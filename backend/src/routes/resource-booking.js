import express from 'express'
import ResourceBooking from '../models/ResourceBooking.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all resource bookings
router.get('/', authenticateToken, async (req, res) => {
  try {
    const bookings = await ResourceBooking.find().populate('bookedBy', 'name email')
    res.json(bookings)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Create a new resource booking
router.post('/', authenticateToken, async (req, res) => {
  try {
    const booking = new ResourceBooking({
      ...req.body,
      bookedBy: req.user.userId
    })
    const savedBooking = await booking.save()
    res.status(201).json(savedBooking)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update a resource booking
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const booking = await ResourceBooking.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!booking) {
      return res.status(404).json({ message: 'Resource booking not found' })
    }
    res.json(booking)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Delete a resource booking
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const booking = await ResourceBooking.findByIdAndDelete(req.params.id)
    if (!booking) {
      return res.status(404).json({ message: 'Resource booking not found' })
    }
    res.json({ message: 'Resource booking deleted' })
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

export default router
