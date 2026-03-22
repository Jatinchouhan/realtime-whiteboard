import express from 'express';
import { protect } from '../middleware/auth.js';
import Session from '../models/Session.js';

const router = express.Router();

router.post('/', protect, async (req, res) => {
  try {
    const { roomId } = req.body;
    if (!roomId) return res.status(400).json({ message: 'roomId is required' });

    let session = await Session.findOne({ roomId });
    if (session) {
      return res.status(400).json({ message: 'Room already exists' });
    }

    session = await Session.create({
      roomId,
      owner: req.user._id,
      elements: [],
      users: []
    });

    res.status(201).json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

router.get('/:roomId', protect, async (req, res) => {
  try {
    const session = await Session.findOne({ roomId: req.params.roomId }).populate('users.userId', 'username');
    if (!session) {
      return res.status(404).json({ message: 'Room not found' });
    }
    res.json(session);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

export default router;
