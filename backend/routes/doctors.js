const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { db } = require('../config/firebase');
const { authenticateUser, checkRole } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimit');

router.use(apiLimiter);
router.use(authenticateUser);

// Get all doctors
router.get('/', async (req, res, next) => {
  try {
    const { specialty, available, limit = 20 } = req.query;

    let query = db.collection('doctors');

    if (specialty) {
      query = query.where('specialty', '==', specialty);
    }

    if (available === 'true') {
      query = query.where('available', '==', true);
    }

    const snapshot = await query.limit(parseInt(limit)).get();

    const doctors = [];
    snapshot.forEach(doc => {
      doctors.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    next(error);
  }
});

// Get single doctor
router.get('/:id', async (req, res, next) => {
  try {
    const doctorDoc = await db.collection('doctors').doc(req.params.id).get();

    if (!doctorDoc.exists) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    res.json({
      success: true,
      doctor: {
        id: doctorDoc.id,
        ...doctorDoc.data()
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create doctor profile (Admin only)
router.post('/', checkRole(['admin']), async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().min(2).max(100).required(),
      specialty: Joi.string().required(),
      experience: Joi.string().required(),
      fee: Joi.number().min(0).required(),
      rating: Joi.number().min(0).max(5).default(0),
      available: Joi.boolean().default(true),
      email: Joi.string().email().required(),
      phone: Joi.string().required(),
      education: Joi.string().required(),
      hospital: Joi.string().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const doctorRef = await db.collection('doctors').add({
      ...value,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Doctor profile created successfully',
      doctorId: doctorRef.id
    });
  } catch (error) {
    next(error);
  }
});

// Update doctor profile
router.put('/:id', checkRole(['admin', 'doctor']), async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().min(2).max(100).optional(),
      specialty: Joi.string().optional(),
      experience: Joi.string().optional(),
      fee: Joi.number().min(0).optional(),
      available: Joi.boolean().optional(),
      email: Joi.string().email().optional(),
      phone: Joi.string().optional(),
      education: Joi.string().optional(),
      hospital: Joi.string().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    await db.collection('doctors').doc(req.params.id).update({
      ...value,
      updatedAt: new Date()
    });

    res.json({
      success: true,
      message: 'Doctor profile updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Delete doctor
router.delete('/:id', checkRole(['admin']), async (req, res, next) => {
  try {
    await db.collection('doctors').doc(req.params.id).delete();

    res.json({
      success: true,
      message: 'Doctor profile deleted successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;