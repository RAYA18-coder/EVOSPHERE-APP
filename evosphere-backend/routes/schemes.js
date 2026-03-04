const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');
const auth = require('../middleware/auth');

// Get all schemes (with filters)
router.get('/', async (req, res) => {
  try {
    const {
      category,
      minAge,
      maxAge,
      gender,
      location,
      profession,
      search,
      page = 1,
      limit = 20
    } = req.query;

    let query = { status: 'active' };

    // Apply filters
    if (category) query.category = category;
    if (gender) query['eligibility.gender'] = gender;
    if (location) query['eligibility.location'] = location;
    if (profession) query['eligibility.profession'] = profession;
    
    if (minAge || maxAge) {
      query['eligibility.minAge'] = {};
      if (minAge) query['eligibility.minAge'].$lte = parseInt(minAge);
      if (maxAge) query['eligibility.maxAge'].$gte = parseInt(maxAge);
    }

    if (search) {
      query.$text = { $search: search };
    }

    const schemes = await Scheme.find(query)
      .sort({ createdAt: -1 })
      .limit(limit * 1)
      .skip((page - 1) * limit);

    const total = await Scheme.countDocuments(query);

    res.json({
      schemes,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      total
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get scheme by ID
router.get('/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findById(req.params.id);
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    // Increment views
    scheme.views += 1;
    await scheme.save();

    res.json(scheme);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get categories
router.get('/meta/categories', async (req, res) => {
  try {
    const categories = await Scheme.aggregate([
      { $match: { status: 'active' } },
      { $group: {
        _id: '$category',
        count: { $sum: 1 }
      }},
      { $sort: { count: -1 } }
    ]);

    res.json(categories);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;