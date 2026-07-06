const express = require('express');
const { body, validationResult } = require('express-validator');
const Lead = require('../models/Lead');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.post('/', [
  body('name').notEmpty(),
  body('email').isEmail(),
  body('phone').notEmpty()
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  const lead = await Lead.create(req.body);
  res.status(201).json({ success: true, data: lead });
});

router.get('/', protect, async (req, res, next) => {
  const leads = await Lead.find().populate('property', 'title').sort('-createdAt');
  res.status(200).json({ success: true, data: leads });
});

router.put('/:id', protect, async (req, res, next) => {
  const lead = await Lead.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: lead });
});

module.exports = router;
