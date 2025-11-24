const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { db } = require('../config/firebase');
const { authenticateUser, checkRole } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimit');

router.use(apiLimiter);
router.use(authenticateUser);

// Get user appointments
router.get('/', async (req, res, next) => {
  try {
    const { status, limit = 20 } = req.query;

    let query = db.collection('appointments')
      .where('patientId', '==', req.user.uid);

    if (status) {
      query = query.where('status', '==', status);
    }

    const snapshot = await query
      .orderBy('appointmentDate', 'desc')
      .limit(parseInt(limit))
      .get();

    const appointments = [];
    snapshot.forEach(doc => {
      appointments.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
});

// Get doctor's appointments
router.get('/doctor/:doctorId', checkRole(['doctor', 'admin']), async (req, res, next) => {
  try {
    const snapshot = await db.collection('appointments')
      .where('doctorId', '==', req.params.doctorId)
      .orderBy('appointmentDate', 'desc')
      .limit(50)
      .get();

    const appointments = [];
    snapshot.forEach(doc => {
      appointments.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    next(error);
  }
});

// Create appointment
router.post('/', async (req, res, next) => {
  try {
    const schema = Joi.object({
      doctorId: Joi.string().required(),
      appointmentDate: Joi.date().iso().required(),
      appointmentTime: Joi.string().required(),
      type: Joi.string().valid('Checkup', 'Consultation', 'Follow-up').required(),
      reason: Joi.string().max(500).optional(),
      notes: Joi.string().max(1000).optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Check if doctor exists
    const doctorDoc = await db.collection('doctors').doc(value.doctorId).get();
    if (!doctorDoc.exists) {
      return res.status(404).json({ error: 'Doctor not found' });
    }

    const doctorData = doctorDoc.data();

    // Check if slot is available
    const existingAppointment = await db.collection('appointments')
      .where('doctorId', '==', value.doctorId)
      .where('appointmentDate', '==', value.appointmentDate)
      .where('appointmentTime', '==', value.appointmentTime)
      .where('status', '!=', 'Cancelled')
      .get();

    if (!existingAppointment.empty) {
      return res.status(400).json({ error: 'This time slot is already booked' });
    }

    const appointmentRef = await db.collection('appointments').add({
      ...value,
      patientId: req.user.uid,
      doctorName: doctorData.name,
      doctorSpecialty: doctorData.specialty,
      fee: doctorData.fee,
      status: 'Pending',
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Appointment booked successfully',
      appointmentId: appointmentRef.id
    });
  } catch (error) {
    next(error);
  }
});

// Update appointment status
router.patch('/:id/status', async (req, res, next) => {
  try {
    const schema = Joi.object({
      status: Joi.string().valid('Pending', 'Confirmed', 'Completed', 'Cancelled').required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const appointmentDoc = await db.collection('appointments').doc(req.params.id).get();
    
    if (!appointmentDoc.exists) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    await db.collection('appointments').doc(req.params.id).update({
      status: value.status,
      updatedAt: new Date()
    });

    res.json({
      success: true,
      message: 'Appointment status updated successfully'
    });
  } catch (error) {
    next(error);
  }
});

// Cancel appointment
router.delete('/:id', async (req, res, next) => {
  try {
    const appointmentDoc = await db.collection('appointments').doc(req.params.id).get();
    
    if (!appointmentDoc.exists) {
      return res.status(404).json({ error: 'Appointment not found' });
    }

    const appointmentData = appointmentDoc.data();

    // Only patient or admin can cancel
    if (appointmentData.patientId !== req.user.uid && req.userRole !== 'admin') {
      return res.status(403).json({ error: 'Not authorized to cancel this appointment' });
    }

    await db.collection('appointments').doc(req.params.id).update({
      status: 'Cancelled',
      updatedAt: new Date()
    });

    res.json({
      success: true,
      message: 'Appointment cancelled successfully'
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;