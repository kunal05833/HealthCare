const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const morgan = require('morgan');
const compression = require('compression');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// ---------------- Security Middleware ----------------
app.use(helmet());
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));

// ---------------- Logging + Compression ----------------
app.use(compression());
app.use(morgan('dev'));

// ---------------- Body Parser ----------------
app.use(express.json({ limit: '10mb' }));
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// ---------------- Health Check ----------------
app.get('/health', (req, res) => {
  res.json({
    status: 'OK',
    timestamp: new Date().toISOString(),
    uptime: process.uptime()
  });
});

// ---------------- Test Route ----------------
app.get('/api/test', (req, res) => {
  res.json({
    message: 'Backend is working!',
    version: '1.0.0'
  });
});

// ---------------- Import Routes ----------------
const authRoutes = require('./routes/authRoutes');
const aiRoutes = require('./routes/aiRoutes');

// ---------------- Use Routes ----------------
app.use('/api/auth', authRoutes);
app.use('/api/ai', aiRoutes);

// ---------------- 404 Handler ----------------
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// ---------------- Global Error Handler ----------------
app.use((err, req, res, next) => {
  console.error('Error:', err);

  res.status(err.status || 500).json({
    error: err.message || 'Internal server error',
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
});

// ---------------- Start Server ----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`📍 Environment: ${process.env.NODE_ENV || 'development'}`);
  console.log(`🔗 Frontend URL: ${process.env.FRONTEND_URL || 'http://localhost:3000'}`);
  console.log(`✅ Health: http://localhost:${PORT}/health`);
  console.log(`✅ Test: http://localhost:${PORT}/api/test`);
});

module.exports = app;
