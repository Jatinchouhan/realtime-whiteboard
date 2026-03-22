import mongoose from 'mongoose';

const elementSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  points: { type: [Number], default: [] },
  x: { type: Number },
  y: { type: Number },
  width: { type: Number },
  height: { type: Number },
  fill: { type: String },
  stroke: { type: String },
  strokeWidth: { type: Number },
  text: { type: String },
  fontSize: { type: Number },
  lastUpdated: { type: Date, default: Date.now }
}, { _id: false });

const sessionSchema = new mongoose.Schema({
  roomId: {
    type: String,
    required: true,
    unique: true
  },
  owner: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  elements: [elementSchema],
  users: [{
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    joinedAt: { type: Date, default: Date.now }
  }],
}, { timestamps: true });

export default mongoose.model('Session', sessionSchema);
