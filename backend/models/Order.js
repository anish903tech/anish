const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  designName: { type: String, required: true },
  description: { type: String },
  length: { type: Number, required: true },
  breadth: { type: Number, required: true },
  image: { type: String }, // Cloudinary URL
  status: { type: String, enum: ['pending', 'approved', 'rejected'], default: 'pending' },
}, { timestamps: true });

module.exports = mongoose.model('Order', orderSchema);