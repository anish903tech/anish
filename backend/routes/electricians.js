const express = require('express');
const User = require('../models/User');
const Booking = require('../models/Booking');
const auth = require('../middleware/auth');

const router = express.Router();

// Get verified electricians
router.get('/', async (req, res) => {
  try {
    const electricians = await User.find({ role: 'electrician', verified: true });
    res.json(electricians);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Verify electrician (admin)
router.put('/:id/verify', auth, async (req, res) => {
  if (req.user.role !== 'admin') return res.status(403).json({ error: 'Access denied' });
  try {
    const electrician = await User.findByIdAndUpdate(req.params.id, { verified: true }, { new: true });
    res.json(electrician);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Book electrician
router.post('/book', auth, async (req, res) => {
  const { electricianId, date, issue } = req.body;
  try {
    const booking = new Booking({ customer: req.user.id, electrician: electricianId, date, issue });
    await booking.save();
    res.status(201).json(booking);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get bookings (electrician)
router.get('/bookings', auth, async (req, res) => {
  if (req.user.role !== 'electrician') return res.status(403).json({ error: 'Access denied' });
  try {
    const bookings = await Booking.find({ electrician: req.user.id }).populate('customer');
    res.json(bookings);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;