const mongoose = require('mongoose');

const bookingSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  electrician: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  date: { type: Date, required: true },
  issue: { type: String },
  cost: { type: Number },
  status: { type: String, enum: ['pending', 'completed'], default: 'pending' },
  review: { type: String },
  rating: { type: Number },
}, { timestamps: true });

module.exports = mongoose.model('Booking', bookingSchema);