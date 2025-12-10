import mongoose from 'mongoose'

const resourceBookingSchema = new mongoose.Schema({
  resourceName: { type: String, required: true },
  bookedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  startTime: { type: Date, required: true },
  endTime: { type: Date, required: true },
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
  createdAt: { type: Date, default: Date.now },
})

const ResourceBooking = mongoose.model('ResourceBooking', resourceBookingSchema)

export default ResourceBooking
