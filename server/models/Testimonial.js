const mongoose = require('mongoose');

const testimonialSchema = new mongoose.Schema({
  name: { type: String, required: true, trim: true },
  designation: { type: String },
  company: { type: String },
  projectName: { type: String },
  city: { type: String },
  rating: { type: Number, min: 1, max: 5, default: 5 },
  review: { type: String, required: true },
  avatar: { type: String },
  videoUrl: { type: String },
  isVideo: { type: Boolean, default: false },
  isActive: { type: Boolean, default: true },
  isFeatured: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model('Testimonial', testimonialSchema);
