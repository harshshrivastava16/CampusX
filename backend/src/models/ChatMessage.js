import mongoose from 'mongoose'

const chatMessageSchema = new mongoose.Schema({
  sender: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  receiver: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }, // Optional for global chat
  message: { type: String, required: true },
  timestamp: { type: Date, default: Date.now },
})

const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema)

export default ChatMessage
