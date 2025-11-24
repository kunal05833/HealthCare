const express = require('express');
const router = express.Router();
const { db } = require('../config/firebase');
const { authenticateUser, checkRole } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimit');

router.use(apiLimiter);
router.use(authenticateUser);
router.use(checkRole(['doctor', 'admin']));

// Get all patients
router.get('/', async (req, res, next) => {
  try {
    const { limit = 50 } = req.query;

    const snapshot = await db.collection('users')
      .where('role', '==', 'patient')
      .limit(parseInt(limit))
      .get();

    const patients = [];
    snapshot.forEach(doc => {
      const data = doc.data();
      patients.push({
        id: doc.id,
        name: data.name,
        email: data.email,
        phone: data.phone,
        age: data.age,
        gender: data.gender,
        bloodGroup: data.bloodGroup,
        createdAt: data.createdAt
      });
    });

    res.json({
      success: true,
      count: patients.length,
      patients
    });
  } catch (error) {
    next(error);
  }
});

// Get patient details
router.get('/:id', async (req, res, next) => {
  try {
    const patientDoc = await db.collection('users').doc(req.params.id).get();

    if (!patientDoc.exists) {
      return res.status(404).json({ error: 'Patient not found' });
    }

    const patientData = patientDoc.data();

    if (patientData.role !== 'patient') {
      return res.status(400).json({ error: 'Not a patient account' });
    }

    // Get patient appointments
    const appointmentsSnapshot = await db.collection('appointments')
      .where('patientId', '==', req.params.id)
      .orderBy('appointmentDate', 'desc')
      .limit(10)
      .get();

    const appointments = [];
    appointmentsSnapshot.forEach(doc => {
      appointments.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      patient: {
        id: patientDoc.id,
        ...patientData
      },
      appointments
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;