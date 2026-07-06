const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true },
  title: String,
  content: { type: String, required: true },
  avatar: String,
  rating: {
    type: Number,
    min: 1,
    max: 5,
    default: 5
  },
  isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
