const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { db } = require('../config/firebase');
const { authenticateUser, checkRole } = require('../middleware/auth');
const { apiLimiter } = require('../middleware/rateLimit');

router.use(apiLimiter);
router.use(authenticateUser);

// Get all medicines
router.get('/', async (req, res, next) => {
  try {
    const { search, chemist, inStock, limit = 50 } = req.query;

    let query = db.collection('medicines');

    if (chemist) {
      query = query.where('chemist', '==', chemist);
    }

    if (inStock === 'true') {
      query = query.where('stock', '>', 0);
    }

    const snapshot = await query.limit(parseInt(limit)).get();

    let medicines = [];
    snapshot.forEach(doc => {
      medicines.push({
        id: doc.id,
        ...doc.data()
      });
    });

    // Search filter (client-side for simplicity)
    if (search) {
      const searchLower = search.toLowerCase();
      medicines = medicines.filter(med => 
        med.name.toLowerCase().includes(searchLower)
      );
    }

    res.json({
      success: true,
      count: medicines.length,
      medicines
    });
  } catch (error) {
    next(error);
  }
});

// Get single medicine
router.get('/:id', async (req, res, next) => {
  try {
    const medicineDoc = await db.collection('medicines').doc(req.params.id).get();

    if (!medicineDoc.exists) {
      return res.status(404).json({ error: 'Medicine not found' });
    }

    res.json({
      success: true,
      medicine: {
        id: medicineDoc.id,
        ...medicineDoc.data()
      }
    });
  } catch (error) {
    next(error);
  }
});

// Create medicine order
router.post('/order', async (req, res, next) => {
  try {
    const schema = Joi.object({
      items: Joi.array().items(
        Joi.object({
          medicineId: Joi.string().required(),
          quantity: Joi.number().min(1).required()
        })
      ).min(1).required(),
      deliveryAddress: Joi.string().required(),
      phone: Joi.string().required(),
      prescriptionUrl: Joi.string().uri().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Calculate total
    let totalAmount = 0;
    const itemsWithDetails = [];

    for (const item of value.items) {
      const medicineDoc = await db.collection('medicines').doc(item.medicineId).get();
      
      if (!medicineDoc.exists) {
        return res.status(404).json({ error: `Medicine ${item.medicineId} not found` });
      }

      const medicineData = medicineDoc.data();

      if (medicineData.stock < item.quantity) {
        return res.status(400).json({ 
          error: `Insufficient stock for ${medicineData.name}` 
        });
      }

      const itemTotal = medicineData.price * item.quantity;
      totalAmount += itemTotal;

      itemsWithDetails.push({
        medicineId: item.medicineId,
        name: medicineData.name,
        price: medicineData.price,
        quantity: item.quantity,
        subtotal: itemTotal
      });
    }

    const orderRef = await db.collection('orders').add({
      userId: req.user.uid,
      items: itemsWithDetails,
      totalAmount,
      deliveryAddress: value.deliveryAddress,
      phone: value.phone,
      prescriptionUrl: value.prescriptionUrl || null,
      status: 'Pending',
      orderDate: new Date(),
      createdAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Order placed successfully',
      orderId: orderRef.id,
      totalAmount
    });
  } catch (error) {
    next(error);
  }
});

// Get user orders
router.get('/orders/my-orders', async (req, res, next) => {
  try {
    const snapshot = await db.collection('orders')
      .where('userId', '==', req.user.uid)
      .orderBy('orderDate', 'desc')
      .limit(20)
      .get();

    const orders = [];
    snapshot.forEach(doc => {
      orders.push({
        id: doc.id,
        ...doc.data()
      });
    });

    res.json({
      success: true,
      count: orders.length,
      orders
    });
  } catch (error) {
    next(error);
  }
});

// Add medicine (Admin/Chemist only)
router.post('/', checkRole(['admin', 'chemist']), async (req, res, next) => {
  try {
    const schema = Joi.object({
      name: Joi.string().required(),
      price: Joi.number().min(0).required(),
      stock: Joi.number().min(0).required(),
      chemist: Joi.string().required(),
      description: Joi.string().optional(),
      manufacturer: Joi.string().optional(),
      expiryDate: Joi.date().iso().optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const medicineRef = await db.collection('medicines').add({
      ...value,
      createdAt: new Date(),
      updatedAt: new Date()
    });

    res.status(201).json({
      success: true,
      message: 'Medicine added successfully',
      medicineId: medicineRef.id
    });
  } catch (error) {
    next(error);
  }
});

module.exports = router;