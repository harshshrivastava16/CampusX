import express from 'express'
import Event from '../models/Event.js'
import Notification from '../models/Notification.js'
import User from '../models/User.js'
import Announcement from '../models/Announcement.js'

const router = express.Router()

// Get all events
router.get('/', async (req, res) => {
  try {
    const events = await Event.find().sort({ date: -1 })
    res.json(events)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Create new event
router.post('/', async (req, res) => {
  try {
    const { title, description, date, time, location, organizer, society, image, category, maxAttendees, tags } = req.body
    if (!title || !date) {
      return res.status(400).json({ message: 'Title and date are required' })
    }

    const newEvent = new Event({
      title,
      description,
      date,
      time,
      location,
      organizer,
      society,
      image,
      category,
      maxAttendees,
      tags,
      status: 'pending' // Default status for new events
    })

    await newEvent.save()

    // Create notification for SuperAdmin about new event request
    const superAdmins = await User.find({ role: 'SuperAdmin' })
    for (const admin of superAdmins) {
      const notification = new Notification({
        user: admin._id,
        title: 'New Event Request',
        message: `A new event "${title}" has been submitted for approval.`,
        type: 'event_request',
        relatedId: newEvent._id,
        relatedModel: 'Event'
      })
      await notification.save()
    }

    res.status(201).json(newEvent)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Get event by ID
router.get('/:id', async (req, res) => {
  try {
    const event = await Event.findById(req.params.id)
    if (!event) {
      return res.status(404).json({ message: 'Event not found' })
    }
    res.json(event)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Update event by ID (including approval/rejection)
router.put('/:id', async (req, res) => {
  try {
    const { status, ...updateData } = req.body
    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, { ...updateData, updatedAt: new Date() }, { new: true })

    if (!updatedEvent) {
      return res.status(404).json({ message: 'Event not found' })
    }

    // If status is being updated to approved or rejected, send notifications
    if (status && (status === 'approved' || status === 'rejected')) {
      updatedEvent.status = status
      await updatedEvent.save()

      // Notify the society/organizer
      if (updatedEvent.organizer) {
        const notification = new Notification({
          user: updatedEvent.organizer,
          title: status === 'approved' ? 'Event Approved' : 'Event Rejected',
          message: `Your event "${updatedEvent.title}" has been ${status}.`,
          type: 'event_status',
          relatedId: updatedEvent._id,
          relatedModel: 'Event'
        })
        await notification.save()
      }

      // If approved, create announcement and notify all users about the new event
      if (status === 'approved') {
        // Create announcement for the new event
        const announcement = new Announcement({
          title: `New Event Launched: ${updatedEvent.title}`,
          description: `The event "${updatedEvent.title}" is now live! Join us for an exciting experience.`,
          postedBy: null // System announcement
        })
        await announcement.save()

        // Notify all users about the new event
        const allUsers = await User.find({ role: { $nin: ['SuperAdmin', 'SocietyAdmin'] } })
        for (const user of allUsers) {
          const notification = new Notification({
            user: user._id,
            title: 'New Event Available',
            message: `A new event "${updatedEvent.title}" is now available for registration.`,
            type: 'new_event',
            relatedId: updatedEvent._id,
            relatedModel: 'Event'
          })
          await notification.save()
        }
      }
    }

    res.json(updatedEvent)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Update event status (approve/reject)
router.put('/:id/status', async (req, res) => {
  try {
    const { status } = req.body
    if (!status || !['approved', 'rejected'].includes(status)) {
      return res.status(400).json({ message: 'Valid status (approved or rejected) is required' })
    }

    const updatedEvent = await Event.findByIdAndUpdate(req.params.id, { status, updatedAt: new Date() }, { new: true })

    if (!updatedEvent) {
      return res.status(404).json({ message: 'Event not found' })
    }

    // Notify the society/organizer
    if (updatedEvent.organizer) {
      const notification = new Notification({
        user: updatedEvent.organizer,
        title: status === 'approved' ? 'Event Approved' : 'Event Rejected',
        message: `Your event "${updatedEvent.title}" has been ${status}.`,
        type: 'event_status',
        relatedId: updatedEvent._id,
        relatedModel: 'Event'
      })
      await notification.save()
    }

    // If approved, create announcement and notify all users about the new event
    if (status === 'approved') {
      // Create announcement for the new event
      const announcement = new Announcement({
        title: `New Event Launched: ${updatedEvent.title}`,
        description: `The event "${updatedEvent.title}" is now live! Join us for an exciting experience.`,
        postedBy: null // System announcement
      })
      await announcement.save()

      // Notify all users about the new event
      const allUsers = await User.find({ role: { $nin: ['SuperAdmin', 'SocietyAdmin'] } })
      for (const user of allUsers) {
        const notification = new Notification({
          user: user._id,
          title: 'New Event Available',
          message: `A new event "${updatedEvent.title}" is now available for registration.`,
          type: 'new_event',
          relatedId: updatedEvent._id,
          relatedModel: 'Event'
        })
        await notification.save()
      }
    }

    res.json(updatedEvent)
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

// Delete event by ID
router.delete('/:id', async (req, res) => {
  try {
    const deletedEvent = await Event.findByIdAndDelete(req.params.id)
    if (!deletedEvent) {
      return res.status(404).json({ message: 'Event not found' })
    }
    res.json({ message: 'Event deleted successfully' })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
})

export default router
