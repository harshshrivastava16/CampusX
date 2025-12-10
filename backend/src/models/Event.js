import mongoose from 'mongoose'

const eventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: { type: String },
  date: { type: Date, required: true },
  time: { type: String },
  location: { type: String },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  society: { type: mongoose.Schema.Types.ObjectId, ref: 'Society' },
  image: { type: String },
  category: { type: String, enum: ['Tech Events', 'Cultural Events', 'Sports Events', 'Workshops', 'Academic Events', 'Social Events', 'Other'], default: 'Tech Events' },
  maxAttendees: { type: Number },
  tags: [{ type: String }],
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
  updatedAt: { type: Date, default: Date.now },
})

const Event = mongoose.model('Event', eventSchema)

export default Event
