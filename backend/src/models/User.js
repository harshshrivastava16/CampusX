import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  name: { type: String, default: '' },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, default: 'Student' },
  avatar: { type: String, default: '' },
  createdAt: { type: Date, default: Date.now }
})

const User = mongoose.model('User', userSchema)

export default User
