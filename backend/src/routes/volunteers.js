import express from 'express'
import Volunteer from '../models/Volunteer.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all volunteers
router.get('/', authenticateToken, async (req, res) => {
  try {
    const volunteers = await Volunteer.find().populate('user', 'name email').populate('event', 'title date')
    res.json(volunteers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Get volunteers by event
router.get('/event/:eventId', authenticateToken, async (req, res) => {
  try {
    const volunteers = await Volunteer.find({ event: req.params.eventId }).populate('user', 'name email')
    res.json(volunteers)
  } catch (error) {
    res.status(500).json({ message: error.message })
  }
})

// Apply as volunteer
router.post('/', authenticateToken, async (req, res) => {
  try {
    const volunteer = new Volunteer({
      ...req.body,
      user: req.user.userId
    })
    const savedVolunteer = await volunteer.save()
    res.status(201).json(savedVolunteer)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

// Update volunteer status
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const volunteer = await Volunteer.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!volunteer) {
      return res.status(404).json({ message: 'Volunteer not found' })
    }
    res.json(volunteer)
  } catch (error) {
    res.status(400).json({ message: error.message })
  }
})

export default router
