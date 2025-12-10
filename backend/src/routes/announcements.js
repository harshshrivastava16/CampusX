import express from 'express'
import Announcement from '../models/Announcement.js'

const router = express.Router()

// Get all announcements
router.get('/', async (req, res) => {
  try {
    const announcements = await Announcement.find().sort({ createdAt: -1 }).populate('postedBy', 'username')
    res.json(announcements)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Create new announcement
router.post('/', async (req, res) => {
  try {
    const { title, description, postedBy } = req.body
    if (!title) {
      return res.status(400).json({ message: 'Title is required' })
    }
    const newAnnouncement = new Announcement({ title, description, postedBy })
    await newAnnouncement.save()
    res.status(201).json(newAnnouncement)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Get announcement by ID
router.get('/:id', async (req, res) => {
  try {
    const announcement = await Announcement.findById(req.params.id).populate('postedBy', 'username')
    if (!announcement) {
      return res.status(404).json({ message: 'Announcement not found' })
    }
    res.json(announcement)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Update announcement by ID
router.put('/:id', async (req, res) => {
  try {
    const updatedAnnouncement = await Announcement.findByIdAndUpdate(req.params.id, req.body, { new: true })
    if (!updatedAnnouncement) {
      return res.status(404).json({ message: 'Announcement not found' })
    }
    res.json(updatedAnnouncement)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Delete announcement by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedAnnouncement = await Announcement.findByIdAndDelete(req.params.id)
    if (!deletedAnnouncement) {
      return res.status(404).json({ message: 'Announcement not found' })
    }
    res.json({ message: 'Announcement deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
