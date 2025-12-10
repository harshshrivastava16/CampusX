import mongoose from 'mongoose'

const notificationSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true
  },
  message: {
    type: String,
    required: true
  },
  type: {
    type: String,
    enum: ['info', 'warning', 'success', 'error', 'event_request', 'event_status', 'new_event'],
    default: 'info'
  },
  relatedId: {
    type: mongoose.Schema.Types.ObjectId,
    refPath: 'relatedModel'
  },
  relatedModel: {
    type: String,
    enum: ['Event', 'Announcement', 'ResourceBooking']
  },
  read: {
    type: Boolean,
    default: false
  }
}, {
  timestamps: true
})

const Notification = mongoose.model('Notification', notificationSchema)

export default Notification
