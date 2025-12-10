import mongoose from 'mongoose'

const leaderboardSchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  points: { type: Number, default: 0 },
  badges: { type: Number, default: 0 },
  engagement: { type: String },
  period: { type: String, enum: ['monthly', 'semester', 'all-time'], default: 'all-time' },
  createdAt: { type: Date, default: Date.now },
})

const Leaderboard = mongoose.model('Leaderboard', leaderboardSchema)

export default Leaderboard
