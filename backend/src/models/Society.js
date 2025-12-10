import mongoose from 'mongoose'

const societySchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  description: { type: String },
  category: { type: String, enum: ['Academic', 'Cultural', 'Sports', 'Technical', 'Social', 'Volunteer'], default: 'Academic' },
  logo: { type: String },
  banner: { type: String },
  location: { type: String },
  website: { type: String },
  tags: [{ type: String }],
  memberCount: { type: Number, default: 0 },
  rating: { type: Number, min: 0, max: 5, default: 0 },
  reviewCount: { type: Number, default: 0 },
  isVerified: { type: Boolean, default: false },
  organizer: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  createdAt: { type: Date, default: Date.now }
})

const Society = mongoose.model('Society', societySchema)

export default Society
