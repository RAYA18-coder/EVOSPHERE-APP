const express = require('express');
const router = express.Router();
const Scheme = require('../models/Scheme');
const User = require('../models/User');
const auth = require('../middleware/auth');
const adminAuth = require('../middleware/adminAuth');
const { scrapeSchemes } = require('../utils/scraper');

// All admin routes require both auth and adminAuth
router.use(auth, adminAuth);

// Get dashboard stats
router.get('/stats', async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalSchemes = await Scheme.countDocuments();
    const activeSchemes = await Scheme.countDocuments({ status: 'active' });
    const totalSaved = await Scheme.aggregate([
      { $group: { _id: null, total: { $sum: '$savedCount' } } }
    ]);

    res.json({
      totalUsers,
      totalSchemes,
      activeSchemes,
      totalSaved: totalSaved[0]?.total || 0
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Add new scheme (manual)
router.post('/schemes', async (req, res) => {
  try {
    const schemeData = req.body;
    
    const scheme = new Scheme(schemeData);
    await scheme.save();

    res.status(201).json({
      message: 'Scheme added successfully',
      scheme
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update scheme
router.put('/schemes/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndUpdate(
      req.params.id,
      { ...req.body, updatedAt: Date.now() },
      { new: true }
    );

    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json({
      message: 'Scheme updated successfully',
      scheme
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete scheme
router.delete('/schemes/:id', async (req, res) => {
  try {
    const scheme = await Scheme.findByIdAndDelete(req.params.id);
    
    if (!scheme) {
      return res.status(404).json({ message: 'Scheme not found' });
    }

    res.json({ message: 'Scheme deleted successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Trigger web scraping
router.post('/scrape-schemes', async (req, res) => {
  try {
    const { sources } = req.body;
    
    // Start scraping in background
    scrapeSchemes(sources).then(results => {
      console.log(`Scraped ${results.length} new schemes`);
    });

    res.json({ message: 'Scraping started' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all users
router.get('/users', async (req, res) => {
  try {
    const users = await User.find()
      .select('-password')
      .sort({ createdAt: -1 })
      .limit(100);

    res.json(users);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;