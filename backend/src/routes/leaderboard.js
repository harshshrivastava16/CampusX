import express from 'express'
import Leaderboard from '../models/Leaderboard.js'
import User from '../models/User.js'
import Society from '../models/Society.js'

const router = express.Router()

// Get all leaderboard data
router.get('/all-time', async (req, res) => {
  try {
    const students = await Leaderboard.find({ period: 'all-time' })
      .populate('user', 'name email')
      .sort({ points: -1 })
      .limit(10)

    const societies = await Society.find()
      .sort({ events: -1, attendance: -1 })
      .limit(10)

    // Transform societies data to match frontend expectations
    const transformedSocieties = societies.map((society, index) => ({
      rank: index + 1,
      name: society.name,
      events: society.events || 0,
      attendance: society.attendance || 0,
      rating: society.rating || '4.5 ⭐',
      icon: index === 0 ? '🏆' : index === 1 ? '🥈' : index === 2 ? '🥉' : '🏅'
    }))

    // Transform students data
    const transformedStudents = students.map((entry, index) => ({
      rank: index + 1,
      name: entry.user?.name || 'Unknown User',
      points: entry.points || 0,
      badges: entry.badges || 0,
      engagement: `${entry.engagement || 85}%`
    }))

    res.json({
      societies: transformedSocieties,
      students: transformedStudents
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Get leaderboard by period
router.get('/:period', async (req, res) => {
  try {
    const period = req.params.period
    if (!['monthly', 'semester', 'all-time'].includes(period)) {
      return res.status(400).json({ message: 'Invalid period' })
    }
    const leaderboard = await Leaderboard.find({ period })
      .populate('user', 'username email')
      .sort({ points: -1 })
      .limit(50)
    res.json(leaderboard)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
