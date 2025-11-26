const { auth, db } = require('../config/firebase');

// ------------------------
// 🔐 Authenticate User
// ------------------------
const authenticateUser = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split('Bearer ')[1];

    // 🔥 FIX: auth() instead of auth
    const decodedToken = await auth().verifyIdToken(token);

    req.user = decodedToken;
    next();
  } catch (error) {
    console.error('Auth error:', error);
    res.status(401).json({ error: 'Invalid or expired token' });
  }
};


// ------------------------
// 🔐 Role Checker
// ------------------------
const checkRole = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const userDoc = await db.collection('users').doc(req.user.uid).get();

      if (!userDoc.exists) {
        return res.status(404).json({ error: 'User not found' });
      }

      const userData = userDoc.data();

      if (!allowedRoles.includes(userData.role)) {
        return res.status(403).json({ error: 'Access denied' });
      }

      req.userRole = userData.role;
      next();
    } catch (error) {
      console.error('Role check error:', error);
      res.status(500).json({ error: 'Authorization failed' });
    }
  };
};

module.exports = { authenticateUser, checkRole };
