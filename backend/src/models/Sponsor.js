import mongoose from 'mongoose'

const sponsorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  contact: { type: String, required: true },
  contribution: { type: Number, required: true },
  status: { type: String, enum: ['Active', 'Inactive'], default: 'Active' },
  createdAt: { type: Date, default: Date.now }
})

const Sponsor = mongoose.model('Sponsor', sponsorSchema)

export default Sponsor
