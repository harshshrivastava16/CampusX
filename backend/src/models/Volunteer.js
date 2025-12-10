import mongoose from 'mongoose'

const volunteerSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  event: { type: mongoose.Schema.Types.ObjectId, ref: 'Event', required: true },
  role: { type: String, required: true },
  status: { type: String, enum: ['applied', 'approved', 'rejected'], default: 'applied' },
  appliedAt: { type: Date, default: Date.now },
})

const Volunteer = mongoose.model('Volunteer', volunteerSchema)

export default Volunteer
