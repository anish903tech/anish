const mongoose = require('mongoose');

const energySchema = new mongoose.Schema({
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  reading: { type: Number, required: true }, // current reading
  saved: { type: Number, default: 0 }, // kWh saved
  status: { type: String, enum: ['open', 'closed'], default: 'closed' },
}, { timestamps: true });

module.exports = mongoose.model('Energy', energySchema);