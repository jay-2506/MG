const express = require('express');
const { body, validationResult } = require('express-validator');
const Property = require('../models/Property');
const { protect } = require('../middleware/auth');
const router = express.Router();

router.get('/', async (req, res, next) => {
  try {
    let query;
    const reqQuery = { ...req.query };
    const removeFields = ['select', 'sort', 'page', 'limit', 'search'];
    removeFields.forEach(param => delete reqQuery[param]);

    // Make city and locality case-insensitive regex
    if (reqQuery.city) {
      reqQuery.city = { $regex: reqQuery.city, $options: 'i' };
    }
    if (reqQuery.locality) {
      reqQuery.locality = { $regex: reqQuery.locality, $options: 'i' };
    }

    let queryStr = JSON.stringify(reqQuery);
    queryStr = queryStr.replace(/\b(gt|gte|lt|lte|in)\b/g, match => `$${match}`);
    query = Property.find(JSON.parse(queryStr));

    // General search across title, city, locality
    if (req.query.search) {
      const searchRegex = { $regex: req.query.search, $options: 'i' };
      query = Property.find({
        ...JSON.parse(queryStr),
        $or: [
          { title: searchRegex },
          { city: searchRegex },
          { locality: searchRegex },
        ],
      });
    }

    if (req.query.select) {
      const fields = req.query.select.split(',').join(' ');
      query = query.select(fields);
    }

    if (req.query.sort) {
      const sortBy = req.query.sort.split(',').join(' ');
      query = query.sort(sortBy);
    } else {
      query = query.sort('-createdAt');
    }

    const page = parseInt(req.query.page, 10) || 1;
    const limit = parseInt(req.query.limit, 10) || 10;
    const startIndex = (page - 1) * limit;
    const endIndex = page * limit;
    const total = await Property.countDocuments();

    query = query.skip(startIndex).limit(limit);

    const properties = await query;
    const pagination = {};
    if (endIndex < total) pagination.next = { page: page + 1, limit };
    if (startIndex > 0) pagination.prev = { page: page - 1, limit };

    res.status(200).json({ success: true, count: properties.length, pagination, data: properties });
  } catch (err) {
    next(err);
  }
});

router.get('/:id', async (req, res, next) => {
  const property = await Property.findById(req.params.id).populate('createdBy', 'name email phone');
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  res.status(200).json({ success: true, data: property });
});

router.post('/', protect, [
  body('title').notEmpty(),
  body('description').notEmpty(),
  body('type').isIn(['apartment', 'villa', 'plot', 'commercial', 'house']),
  body('listingType').isIn(['sale', 'rent']),
  body('price').isNumeric(),
  body('area').isNumeric(),
  body('bedrooms').isNumeric(),
  body('bathrooms').isNumeric(),
  body('city').notEmpty(),
  body('locality').notEmpty()
], async (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) return res.status(400).json({ success: false, errors: errors.array() });
  
  // Only allow admins to create properties
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Only admins can add properties' });
  }
  
  req.body.createdBy = req.user.id;
  const property = await Property.create(req.body);
  res.status(201).json({ success: true, data: property });
});

router.put('/:id', protect, async (req, res, next) => {
  let property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  
  // Only allow admins to update properties
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Only admins can update properties' });
  }
  
  property = await Property.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  res.status(200).json({ success: true, data: property });
});

router.delete('/:id', protect, async (req, res, next) => {
  const property = await Property.findById(req.params.id);
  if (!property) return res.status(404).json({ success: false, message: 'Property not found' });
  
  // Only allow admins to delete properties
  if (req.user.role !== 'admin') {
    return res.status(403).json({ success: false, message: 'Only admins can delete properties' });
  }
  
  await property.deleteOne();
  res.status(200).json({ success: true, data: {} });
});

module.exports = router;
