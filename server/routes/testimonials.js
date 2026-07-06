const express = require('express');
const { body, validationResult } = require('express-validator');
const Testimonial = require('../models/Testimonial');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res, next) => {
  const testimonials = await Testimonial.find({ isActive: true }).sort('-createdAt');
  res.status(200).json({ success: true, data: testimonials });
});

router.post('/', protect, [
  body('name').notEmpty(),
  body('content').notEmpty()
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  const testimonial = await Testimonial.create(req.body);
  res.status(201).json({ success: true, data: testimonial });
});

router.put('/:id', protect, async (req, res, next) => {
  const testimonial = await Testimonial.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.status(200).json({ success: true, data: testimonial });
});

router.delete('/:id', protect, async (req, res, next) => {
  await Testimonial.findByIdAndDelete(req.params.id);
  res.status(200).json({ success: true, data: {} });
});

module.exports = router;
