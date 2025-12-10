import express from 'express'
import cors from 'cors'
import morgan from 'morgan'
import dotenv from 'dotenv'
import connectDB from './config/database.js'

import authRoutes from './routes/auth.js'
import eventRoutes from './routes/events.js'
import announcementRoutes from './routes/announcements.js'
import leaderboardRoutes from './routes/leaderboard.js'
import chatRoutes from './routes/chat.js'
import resourceBookingRoutes from './routes/resource-booking.js'
import volunteerRoutes from './routes/volunteers.js'
import notificationRoutes from './routes/notifications.js'
import sponsorRoutes from './routes/sponsors.js'
import societyRoutes from './routes/societies.js'

dotenv.config()

const app = express()

// Connect to database
connectDB()

// Middleware
app.use(cors())
app.use(morgan('dev'))
app.use(express.json())

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/events', eventRoutes)
app.use('/api/announcements', announcementRoutes)
app.use('/api/leaderboard', leaderboardRoutes)
app.use('/api/chat', chatRoutes)
app.use('/api/resource-booking', resourceBookingRoutes)
app.use('/api/volunteers', volunteerRoutes)
app.use('/api/notifications', notificationRoutes)
app.use('/api/sponsors', sponsorRoutes)
app.use('/api/societies', societyRoutes)

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).json({ message: 'Something went wrong!' })
})

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ message: 'Route not found' })
})

const PORT = process.env.PORT || 5000

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
