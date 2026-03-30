const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  role: { type: String, enum: ['customer', 'electrician', 'admin'], default: 'customer' },
  verified: { type: Boolean, default: false }, // for electricians
  rating: { type: Number, default: 0 },
  contact: { type: String },
  location: { type: String },
}, { timestamps: true });

module.exports = mongoose.model('User', userSchema);