const express = require('express');
const Energy = require('../models/Energy');
const auth = require('../middleware/auth');

const router = express.Router();

// Post energy reading
router.post('/', auth, async (req, res) => {
  const { reading, status } = req.body;
  try {
    const lastReading = await Energy.findOne({ user: req.user.id }).sort({ createdAt: -1 });
    const saved = lastReading ? (lastReading.reading - reading) : 0;
    const energy = new Energy({ user: req.user.id, reading, saved, status });
    await energy.save();
    res.status(201).json({ saved, message: status === 'closed' ? 'Door closed: Power-saving mode ON' : 'Door open: Power-saving mode OFF' });
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

// Get energy data
router.get('/', auth, async (req, res) => {
  try {
    const energies = await Energy.find({ user: req.user.id });
    res.json(energies);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
});

module.exports = router;