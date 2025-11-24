const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { auth, db } = require('../config/firebase');
const { authLimiter } = require('../middleware/rateLimit');
const { authenticateUser } = require('../middleware/auth');

// Register User
router.post('/register', authLimiter, async (req, res, next) => {
  try {
    const schema = Joi.object({
      email: Joi.string().email().required(),
      password: Joi.string().min(6).required(),
      name: Joi.string().min(2).max(50).required(),
      role: Joi.string().valid('patient', 'doctor', 'admin').default('patient'),
      phone: Joi.string().pattern(/^\+?[1-9]\d{9,14}$/).optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Create user in Firebase Auth
    const userRecord = await auth.createUser({
      email: value.email,
      password: value.password,
      displayName: value.name
    });

    // Store additional user data in Firestore
    await db.collection('users').doc(userRecord.uid).set({
      email: value.email,
      name: value.name,
      role: value.role,
      phone: value.phone || null,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      user: {
        uid: userRecord.uid,
        email: userRecord.email,
        name: value.name,
        role: value.role
      }
    });
  } catch (error) {
    if (error.code === 'auth/email-already-exists') {
      return res.status(400).json({ error: 'Email already registered' });
    }
    next(error);
  }
});

// Get Current User Profile
router.get('/profile', authenticateUser, async (req, res, next) => {
  try {
    const userDoc = await db.collection('users').doc(req.user.uid).get();
    
    if (!userDoc.exists) {
      return res.status(404).json({ error: 'User profile not found' });
    }

    const userData = userDoc.data();
    
    res.json({
      success: true,
      user: {
        uid: req.user.uid,
        email: req.user.email,
        ...userData
      }
    });
  } catch (error) {
    next(error);
  }
});

// Update Profile
router.put('/profile', authenticateUser, async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().min(2).max(50).optional(),
      phone: Joi.string().pattern(/^\+?[1-9]\d{9,14}$/).optional(),
      age: Joi.number().min(1).max(120).optional(),
      gender: Joi.string().valid('Male', 'Female', 'Other').optional(),
      bloodGroup: Joi.string().valid('A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-').optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    await db.collection('users').doc(req.user.uid).update({
      ...value,
      updatedAt: new Date()
    });

    res.json({
      success: true,
      message: 'Profile updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete Account
router.delete('/account', authenticateUser, async (req, res, next) => {
  try {
    // Delete from Firestore
    await db.collection('users').doc(req.user.uid).delete();
    
    // Delete from Firebase Auth
    await auth.deleteUser(req.user.uid);

    res.json({
      success: true,
      message: 'Account deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;