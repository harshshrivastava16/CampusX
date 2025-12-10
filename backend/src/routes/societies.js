import express from 'express'
import Society from '../models/Society.js'

const router = express.Router()

// Get all societies
router.get('/', async (req, res) => {
  try {
    const societies = await Society.find().sort({ createdAt: -1 })
    res.json(societies)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Create new society
router.post('/', async (req, res) => {
  try {
    const { name, description, category, logo, banner, location, website, tags, organizer } = req.body
    if (!name) {
      return res.status(400).json({ message: 'Name is required' })
    }
    const newSociety = new Society({ name, description, category, logo, banner, location, website, tags, organizer })
    await newSociety.save()
    res.status(201).json(newSociety)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Get society by ID
router.get('/:id', async (req, res) => {
  try {
    const society = await Society.findById(req.params.id)
    if (!society) {
      return res.status(404).json({ message: 'Society not found' })
    }
    res.json(society)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Update society by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedSociety = await Society.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updatedSociety) {
      return res.status(404).json({ message: 'Society not found' })
    }
    res.json(updatedSociety)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Delete society by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedSociety = await Society.findByIdAndDelete(req.params.id)
    if (!deletedSociety) {
      return res.status(404).json({ message: 'Society not found' })
    }
    res.json({ message: 'Society deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
