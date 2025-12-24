// AI Service API Integration
const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export const aiService = {
  // Analyze symptoms using AI
  async analyzeSymptoms(symptoms, userHistory = {}) {
    try {
      const response = await fetch(`${API}/api/ai/analyze-symptoms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms, userHistory })
      });
      return await response.json();
    } catch (error) {
      console.error('AI symptom analysis failed:', error);
      throw error;
    }
  },

  // Generate wellness profile
  async generateWellnessProfile(userData) {
    try {
      const response = await fetch(`${API}/api/ai/wellness-profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userData })
      });
      return await response.json();
    } catch (error) {
      console.error('Wellness profile generation failed:', error);
      throw error;
    }
  },

  // Check drug interactions
  async checkDrugInteractions(medications) {
    try {
      const response = await fetch(`${API}/api/ai/check-interactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medications })
      });
      return await response.json();
    } catch (error) {
      console.error('Drug interaction check failed:', error);
      throw error;
    }
  },

  // Get knowledge base
  async getKnowledgeBase() {
    try {
      const response = await fetch(`${API}/api/ai/knowledge-base`, {
        method: 'GET',
        headers: { 'Content-Type': 'application/json' }
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch knowledge base:', error);
      throw error;
    }
  },

  // Get AI recommendations
  async getRecommendations(symptoms) {
    try {
      const response = await fetch(`${API}/api/ai/recommendations`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ symptoms })
      });
      return await response.json();
    } catch (error) {
      console.error('Failed to fetch recommendations:', error);
      throw error;
    }
  }
};

export default aiService;
