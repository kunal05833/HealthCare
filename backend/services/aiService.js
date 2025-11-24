const anthropic = require('../config/anthropic');

class AIService {
  async analyzeSymptoms(symptoms, userId) {
    try {
      // Log usage for billing/analytics
      await this.logAIUsage(userId, 'symptom_analysis');

      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 1000,
        messages: [{
          role: "user",
          content: `You are a medical AI assistant. Analyze these symptoms and provide possible conditions (NOT a diagnosis). Always remind the user to consult a doctor. Symptoms: ${symptoms}`
        }]
      });

      return {
        success: true,
        analysis: message.content[0].text,
        disclaimer: "This is not a medical diagnosis. Please consult a healthcare professional."
      };
    } catch (error) {
      console.error('AI Symptom Analysis Error:', error);
      throw new Error('Failed to analyze symptoms');
    }
  }

  async generateMedicalSummary(notes, userId) {
    try {
      await this.logAIUsage(userId, 'medical_summary');

      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 500,
        messages: [{
          role: "user",
          content: `Summarize these medical notes into a concise, professional patient summary:\n\n${notes}`
        }]
      });

      return {
        success: true,
        summary: message.content[0].text
      };
    } catch (error) {
      console.error('AI Summary Generation Error:', error);
      throw new Error('Failed to generate summary');
    }
  }

  async chatbot(message, conversationHistory, userId) {
    try {
      await this.logAIUsage(userId, 'chatbot');

      const messages = [
        {
          role: "user",
          content: "You are a helpful healthcare assistant. Provide accurate health information but always advise consulting professionals for medical decisions."
        },
        ...conversationHistory,
        {
          role: "user",
          content: message
        }
      ];

      const response = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 800,
        messages: messages
      });

      return {
        success: true,
        response: response.content[0].text
      };
    } catch (error) {
      console.error('AI Chatbot Error:', error);
      throw new Error('Failed to process chat message');
    }
  }

  async analyzeHealthRisk(patientData, userId) {
    try {
      await this.logAIUsage(userId, 'health_risk');

      const prompt = `Analyze health risks for a patient with the following data:
      - Age: ${patientData.age}
      - Weight: ${patientData.weight}kg
      - Blood Pressure: ${patientData.bp}
      - Lifestyle: ${patientData.lifestyle}
      - Family History: ${patientData.familyHistory || 'None provided'}
      
      Provide risk scores (0-100) for:
      1. Diabetes
      2. Heart Disease
      3. Obesity
      4. Sleep Disorders
      
      Include recommendations for each.`;

      const message = await anthropic.messages.create({
        model: "claude-sonnet-4-20250514",
        max_tokens: 700,
        messages: [{ role: "user", content: prompt }]
      });

      return {
        success: true,
        riskAnalysis: message.content[0].text
      };
    } catch (error) {
      console.error('AI Risk Analysis Error:', error);
      throw new Error('Failed to analyze health risks');
    }
  }

  async logAIUsage(userId, type) {
    const { db } = require('../config/firebase');
    
    try {
      await db.collection('ai_usage').add({
        userId,
        type,
        timestamp: new Date(),
        model: 'claude-sonnet-4-20250514'
      });
    } catch (error) {
      console.error('Failed to log AI usage:', error);
    }
  }

  // Check user's AI usage quota
  async checkUsageQuota(userId) {
    const { db } = require('../config/firebase');
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const usageSnapshot = await db.collection('ai_usage')
      .where('userId', '==', userId)
      .where('timestamp', '>=', today)
      .get();

    const usageCount = usageSnapshot.size;
    const maxDailyUsage = 50; // Configurable limit

    if (usageCount >= maxDailyUsage) {
      throw new Error('Daily AI usage quota exceeded');
    }

    return {
      used: usageCount,
      remaining: maxDailyUsage - usageCount,
      limit: maxDailyUsage
    };
  }
}

module.exports = new AIService();