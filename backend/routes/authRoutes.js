const express = require('express');
const router = express.Router();
const admin = require('../config/firebase'); // Firebase Admin SDK
const jwt = require('jsonwebtoken');

// Generate JWT
const generateToken = (uid, role) => {
  return jwt.sign({ uid, role }, process.env.JWT_SECRET, { expiresIn: '7d' });
};

// ------------------------ REGISTER ------------------------
router.post('/register', async (req, res) => {
  try {
    const { email, password, name, phone, role } = req.body;

    if (!email || !password || !name || !phone || !role) {
      return res.status(400).json({ error: "All fields are required" });
    }

    // Create Firebase user
    const userRecord = await admin.auth().createUser({
      email,
      password,
      displayName: name
    });

    // Store user profile in Firestore
    await admin.firestore().collection('users').doc(userRecord.uid).set({
      uid: userRecord.uid,
      name,
      email,
      phone,
      role,
      createdAt: new Date().toISOString()
    });

    const token = generateToken(userRecord.uid, role);

    res.json({
      message: "User registered successfully",
      token,
      user: {
        uid: userRecord.uid,
        name,
        email,
        phone,
        role
      }
    });

  } catch (err) {
    console.error(err);

    if (err.code === 'auth/email-already-exists') {
      return res.status(400).json({ error: "Email already in use" });
    }

    res.status(500).json({ error: "Registration failed" });
  }
});


// ------------------------ LOGIN ------------------------
router.post('/login', async (req, res) => {
  try {
    const { uid } = req.body;

    if (!uid) return res.status(400).json({ error: "UID is required" });

    const userDoc = await admin.firestore().collection('users').doc(uid).get();

    if (!userDoc.exists) {
      return res.status(404).json({ error: "User not found in database" });
    }

    const user = userDoc.data();
    const token = generateToken(uid, user.role);

    res.json({
      message: "Login successful",
      token,
      user
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Login failed" });
  }
});


// ------------------------ PROFILE ------------------------
router.get('/profile', async (req, res) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];
    if (!token) return res.status(401).json({ error: "No token provided" });

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const userDoc = await admin.firestore().collection('users').doc(decoded.uid).get();
    if (!userDoc.exists) return res.status(404).json({ error: "User not found" });

    res.json({
      message: "Profile fetched",
      user: userDoc.data()
    });

  } catch (err) {
    console.error(err);
    res.status(401).json({ error: "Invalid or expired token" });
  }
});

module.exports = router;
