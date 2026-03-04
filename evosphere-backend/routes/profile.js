const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const User = require('../models/User');
const Scheme = require('../models/Scheme');
const { getRecommendations } = require('../utils/matcher');

// Get user profile
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select('-password');
    res.json(user);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Complete onboarding / Update profile
router.post('/onboarding', auth, async (req, res) => {
  try {
    const profileData = req.body;
    
    const user = await User.findByIdAndUpdate(
      req.user.id,
      { profile: profileData },
      { new: true }
    ).select('-password');

    // Get initial recommendations
    const recommendations = await getRecommendations(user);

    res.json({
      message: 'Profile updated successfully',
      user,
      recommendations
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get personalized recommendations
router.get('/recommendations', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    const recommendations = await getRecommendations(user);
    res.json(recommendations);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Save a scheme
router.post('/save-scheme/:schemeId', auth, async (req, res) => {
  try {
    const { schemeId } = req.params;
    
    const user = await User.findById(req.user.id);
    
    // Check if already saved
    const alreadySaved = user.savedSchemes.some(
      s => s.schemeId.toString() === schemeId
    );

    if (alreadySaved) {
      return res.status(400).json({ message: 'Scheme already saved' });
    }

    user.savedSchemes.push({ schemeId });
    await user.save();

    // Increment scheme saved count
    await Scheme.findByIdAndUpdate(schemeId, { $inc: { savedCount: 1 } });

    res.json({ message: 'Scheme saved successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get saved schemes
router.get('/saved-schemes', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.id).populate({
      path: 'savedSchemes.schemeId',
      model: 'Scheme'
    });

    const savedSchemes = user.savedSchemes
      .map(item => item.schemeId)
      .filter(scheme => scheme && scheme.status === 'active');

    res.json(savedSchemes);

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Remove saved scheme
router.delete('/saved-schemes/:schemeId', auth, async (req, res) => {
  try {
    const { schemeId } = req.params;
    
    await User.findByIdAndUpdate(req.user.id, {
      $pull: { savedSchemes: { schemeId } }
    });

    // Decrement scheme saved count
    await Scheme.findByIdAndUpdate(schemeId, { $inc: { savedCount: -1 } });

    res.json({ message: 'Scheme removed successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;