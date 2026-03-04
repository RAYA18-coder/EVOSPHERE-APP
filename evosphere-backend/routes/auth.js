const express = require('express');
const router = express.Router();
const { body, validationResult } = require('express-validator');
const jwt = require('jsonwebtoken');
const User = require('../models/User');
const Verification = require('../models/Verification');
const { sendEmailVerification, sendOTP } = require('../utils/emailService');

// Generate JWT Token
const generateToken = (user) => {
  return jwt.sign(
    { id: user._id, email: user.email, role: user.role },
    process.env.JWT_SECRET,
    { expiresIn: '7d' }
  );
};

// Signup
router.post('/signup', [
  body('fullName').notEmpty().withMessage('Full name is required'),
  body('email').isEmail().withMessage('Valid email is required'),
  body('phone').isLength({ min: 10, max: 10 }).withMessage('Valid phone number is required'),
  body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { fullName, email, phone, password } = req.body;

    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ 
        message: 'User already exists with this email or phone' 
      });
    }

    // Create user
    const user = new User({
      fullName,
      email,
      phone,
      password,
      isEmailVerified: false,
      isPhoneVerified: false
    });

    await user.save();

    // Generate verification token
    const verificationToken = jwt.sign(
      { userId: user._id, email: user.email },
      process.env.JWT_SECRET,
      { expiresIn: '24h' }
    );

    // Save verification record
    await Verification.create({
      userId: user._id,
      type: 'email',
      token: verificationToken
    });

    // Generate OTP for phone
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    await Verification.create({
      userId: user._id,
      type: 'phone',
      otp: otp,
      expiresAt: new Date(Date.now() + 10 * 60 * 1000) // 10 minutes
    });

    // Try to send emails but don't fail if they don't work
    try {
      await sendEmailVerification(email, verificationToken);
      await sendOTP(phone, otp);
    } catch (emailError) {
      console.log('Email service not configured, but user created:', emailError.message);
      // Don't fail the signup if email fails
    }

    // Generate token for auto-login
    const token = generateToken(user);

    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        profile: user.profile || {},
        role: user.role
      }
    });

  } catch (error) {
    console.error('Signup error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Verify Email
router.get('/verify-email/:token', async (req, res) => {
  try {
    const { token } = req.params;
    
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    const verification = await Verification.findOne({
      userId: decoded.userId,
      token,
      type: 'email',
      verified: false
    });

    if (!verification) {
      return res.status(400).json({ message: 'Invalid or expired verification link' });
    }

    // Update user
    await User.findByIdAndUpdate(decoded.userId, { isEmailVerified: true });
    
    // Mark verification as used
    verification.verified = true;
    await verification.save();

    res.json({ message: 'Email verified successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Verify Phone OTP
router.post('/verify-phone', [
  body('userId').notEmpty(),
  body('otp').isLength({ min: 6, max: 6 })
], async (req, res) => {
  try {
    const { userId, otp } = req.body;

    const verification = await Verification.findOne({
      userId,
      otp,
      type: 'phone',
      verified: false,
      expiresAt: { $gt: new Date() }
    });

    if (!verification) {
      return res.status(400).json({ message: 'Invalid or expired OTP' });
    }

    // Update user
    await User.findByIdAndUpdate(userId, { isPhoneVerified: true });
    
    verification.verified = true;
    await verification.save();

    res.json({ message: 'Phone verified successfully' });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Login
router.post('/login', [
  body('email').isEmail().withMessage('Valid email is required'),
  body('password').notEmpty().withMessage('Password is required')
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    // Find user
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check password
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Generate token
    const token = generateToken(user);

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        isEmailVerified: user.isEmailVerified,
        isPhoneVerified: user.isPhoneVerified,
        profile: user.profile || {},
        role: user.role
      }
    });

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Resend Verification
router.post('/resend-verification', [
  body('email').isEmail(),
  body('type').isIn(['email', 'phone'])
], async (req, res) => {
  try {
    const { email, type } = req.body;

    const user = await User.findOne({ email });
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    if (type === 'email' && user.isEmailVerified) {
      return res.status(400).json({ message: 'Email already verified' });
    }

    if (type === 'phone' && user.isPhoneVerified) {
      return res.status(400).json({ message: 'Phone already verified' });
    }

    if (type === 'email') {
      const verificationToken = jwt.sign(
        { userId: user._id, email: user.email },
        process.env.JWT_SECRET,
        { expiresIn: '24h' }
      );

      await Verification.create({
        userId: user._id,
        type: 'email',
        token: verificationToken
      });

      try {
        await sendEmailVerification(email, verificationToken);
      } catch (e) {
        console.log('Email send failed:', e.message);
      }
      
      res.json({ message: 'Verification email sent' });
    } else {
      const otp = Math.floor(100000 + Math.random() * 900000).toString();
      
      await Verification.create({
        userId: user._id,
        type: 'phone',
        otp: otp,
        expiresAt: new Date(Date.now() + 10 * 60 * 1000)
      });

      try {
        await sendOTP(user.phone, otp);
      } catch (e) {
        console.log('OTP send failed:', e.message);
      }
      
      res.json({ message: 'OTP sent successfully' });
    }

  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// TEMPORARY TEST ENDPOINT - Auto-verifies users
router.post('/test-signup', async (req, res) => {
  try {
    const { fullName, email, phone, password } = req.body;
    
    if (!fullName || !email || !phone || !password) {
      return res.status(400).json({ message: 'All fields required' });
    }
    
    // Check if user exists
    const existingUser = await User.findOne({ $or: [{ email }, { phone }] });
    if (existingUser) {
      return res.status(400).json({ message: 'User already exists' });
    }
    
    // Create user with auto-verify
    const user = new User({
      fullName,
      email,
      phone,
      password,
      isEmailVerified: true,
      isPhoneVerified: true
    });
    
    await user.save();
    
    // Generate token
    const token = generateToken(user);
    
    res.status(201).json({
      message: 'User created successfully',
      token,
      user: {
        id: user._id,
        fullName: user.fullName,
        email: user.email,
        phone: user.phone,
        isEmailVerified: true,
        isPhoneVerified: true,
        profile: {},
        role: user.role
      }
    });
  } catch (error) {
    console.error('Test signup error:', error);
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;