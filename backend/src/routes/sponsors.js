import express from 'express'
import Sponsor from '../models/Sponsor.js'
import { authenticateToken } from '../middleware/auth.js'

const router = express.Router()

// Get all sponsors
router.get('/', authenticateToken, async (req, res) => {
  try {
    const sponsors = await Sponsor.find().sort({ createdAt: -1 })
    res.json(sponsors)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Create new sponsor
router.post('/', authenticateToken, async (req, res) => {
  try {
    const { name, contact, contribution, status } = req.body
    if (!name || !contact || !contribution) {
      return res.status(400).json({ message: 'Name, contact, and contribution are required' })
    }
    const newSponsor = new Sponsor({ name, contact, contribution, status })
    await newSponsor.save()
    res.status(201).json(newSponsor)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Get sponsor by ID
router.get('/:id', authenticateToken, async (req, res) => {
  try {
    const sponsor = await Sponsor.findById(req.params.id)
    if (!sponsor) {
      return res.status(404).json({ message: 'Sponsor not found' })
    }
    res.json(sponsor)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Update sponsor by ID
router.put('/:id', authenticateToken, async (req, res) => {
  try {
    const updatedSponsor = await Sponsor.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updatedSponsor) {
      return res.status(404).json({ message: 'Sponsor not found' })
    }
    res.json(updatedSponsor)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Delete sponsor by ID
router.delete('/:id', authenticateToken, async (req, res) => {
  try {
    const deletedSponsor = await Sponsor.findByIdAndDelete(req.params.id)
    if (!deletedSponsor) {
      return res.status(404).json({ message: 'Sponsor not found' })
    }
    res.json({ message: 'Sponsor deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
