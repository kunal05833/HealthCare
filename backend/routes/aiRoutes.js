const express = require('express');
const router = express.Router();
const Joi = require('joi');
const { authenticateUser } = require('../middleware/auth');
const { aiLimiter } = require('../middleware/rateLimit');
const aiService = require('../services/aiService');

// Apply rate limiting and authentication to all AI routes
router.use(aiLimiter);
router.use(authenticateUser);

// Symptom Analysis
router.post('/analyze-symptoms', async (req, res, next) => {
  try {
    // Validate input
    const schema = Joi.object({
      symptoms: Joi.string().min(10).max(1000).required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    // Check quota
    const quota = await aiService.checkUsageQuota(req.user.uid);
    if (quota.remaining <= 0) {
      return res.status(429).json({ 
        error: 'Daily AI usage quota exceeded',
        quota 
      });
    }

    const result = await aiService.analyzeSymptoms(value.symptoms, req.user.uid);
    
    res.json({
      ...result,
      quota: {
        remaining: quota.remaining - 1,
        limit: quota.limit
      }
    });
  } catch (error) {
    next(error);
  }
});

// Medical Summary Generation
router.post('/generate-summary', async (req, res, next) => {
  try {
    const schema = Joi.object({
      notes: Joi.string().min(20).max(5000).required()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const quota = await aiService.checkUsageQuota(req.user.uid);
    if (quota.remaining <= 0) {
      return res.status(429).json({ 
        error: 'Daily AI usage quota exceeded',
        quota 
      });
    }

    const result = await aiService.generateMedicalSummary(value.notes, req.user.uid);
    
    res.json({
      ...result,
      quota: {
        remaining: quota.remaining - 1,
        limit: quota.limit
      }
    });
  } catch (error) {
    next(error);
  }
});

// Chatbot
router.post('/chat', async (req, res, next) => {
  try {
    const schema = Joi.object({
      message: Joi.string().min(1).max(500).required(),
      conversationHistory: Joi.array().items(
        Joi.object({
          role: Joi.string().valid('user', 'assistant').required(),
          content: Joi.string().required()
        })
      ).max(20).default([])
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const quota = await aiService.checkUsageQuota(req.user.uid);
    if (quota.remaining <= 0) {
      return res.status(429).json({ 
        error: 'Daily AI usage quota exceeded',
        quota 
      });
    }

    const result = await aiService.chatbot(
      value.message, 
      value.conversationHistory, 
      req.user.uid
    );
    
    res.json({
      ...result,
      quota: {
        remaining: quota.remaining - 1,
        limit: quota.limit
      }
    });
  } catch (error) {
    next(error);
  }
});

// Health Risk Analysis
router.post('/health-risk', async (req, res, next) => {
  try {
    const schema = Joi.object({
      age: Joi.number().min(1).max(120).required(),
      weight: Joi.number().min(1).max(500).required(),
      bp: Joi.string().pattern(/^\d{2,3}\/\d{2,3}$/).required(),
      lifestyle: Joi.string().valid('Active', 'Sedentary', 'Moderate').required(),
      familyHistory: Joi.string().max(500).optional()
    });

    const { error, value } = schema.validate(req.body);
    if (error) {
      return res.status(400).json({ error: error.details[0].message });
    }

    const quota = await aiService.checkUsageQuota(req.user.uid);
    if (quota.remaining <= 0) {
      return res.status(429).json({ 
        error: 'Daily AI usage quota exceeded',
        quota 
      });
    }

    const result = await aiService.analyzeHealthRisk(value, req.user.uid);
    
    res.json({
      ...result,
      quota: {
        remaining: quota.remaining - 1,
        limit: quota.limit
      }
    });
  } catch (error) {
    next(error);
  }
});

// Get AI usage quota
router.get('/quota', async (req, res, next) => {
  try {
    const quota = await aiService.checkUsageQuota(req.user.uid);
    res.json(quota);
  } catch (error) {
    next(error);
  }
});

module.exports = router;