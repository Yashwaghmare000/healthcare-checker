/**
 * AI Engine for Healthcare Checker
 * Integrates with OpenAI/Anthropic for intelligent medical analysis
 */

const https = require('https');

// Medical knowledge base for enhanced AI responses
const MEDICAL_KNOWLEDGE_BASE = {
  symptoms: {
    fever: { severity: 'medium', conditions: ['flu', 'cold', 'pneumonia', 'covid'], urgency: 'high' },
    cough: { severity: 'low', conditions: ['cold', 'flu', 'asthma', 'bronchitis'], urgency: 'medium' },
    headache: { severity: 'low', conditions: ['migraine', 'tension', 'fever', 'dehydration'], urgency: 'low' },
    'chest pain': { severity: 'critical', conditions: ['heart disease', 'anxiety', 'muscle strain'], urgency: 'critical' },
    'shortness of breath': { severity: 'critical', conditions: ['asthma', 'pneumonia', 'heart disease'], urgency: 'critical' },
    fatigue: { severity: 'medium', conditions: ['anemia', 'thyroid', 'depression', 'sleep apnea'], urgency: 'medium' },
    'sore throat': { severity: 'low', conditions: ['strep', 'cold', 'flu', 'allergy'], urgency: 'low' },
    'body ache': { severity: 'low', conditions: ['flu', 'cold', 'overexertion', 'fibromyalgia'], urgency: 'low' }
  },
  conditions: {
    flu: { treatment: 'Rest, fluids, antiviral', duration: '7-10 days', severity: 'medium', recommendation: 'See doctor if symptoms worsen' },
    cold: { treatment: 'Rest, hydration, OTC meds', duration: '3-7 days', severity: 'low', recommendation: 'Usually self-limiting' },
    pneumonia: { treatment: 'Antibiotics, rest', duration: '2-3 weeks', severity: 'high', recommendation: 'URGENT: See doctor immediately' },
    asthma: { treatment: 'Inhalers, medication', duration: 'chronic', severity: 'medium', recommendation: 'Manage triggers, see specialist' }
  }
};

// Call OpenAI API for advanced analysis
async function callOpenAIAPI(symptoms, userHistory = {}) {
  return new Promise((resolve, reject) => {
    const prompt = buildMedicalPrompt(symptoms, userHistory);
    
    const data = JSON.stringify({
      model: 'gpt-3.5-turbo',
      messages: [
        {
          role: 'system',
          content: `You are an advanced medical AI assistant for healthcare diagnosis support. 
          Provide evidence-based medical insights, risk assessments, and actionable recommendations.
          IMPORTANT: Always emphasize this is for educational purposes and NOT a replacement for professional medical advice.
          Be empathetic, thorough, and precise in your analysis.`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 1500,
      top_p: 0.9
    });

    const options = {
      hostname: 'api.openai.com',
      port: 443,
      path: '/v1/chat/completions',
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json',
        'Content-Length': data.length
      }
    };

    const req = https.request(options, (res) => {
      let responseData = '';
      res.on('data', (chunk) => { responseData += chunk; });
      res.on('end', () => {
        try {
          const parsed = JSON.parse(responseData);
          if (parsed.error) {
            reject(new Error(`OpenAI API error: ${parsed.error.message}`));
          } else {
            const content = parsed.choices?.[0]?.message?.content || 'Unable to analyze symptoms';
            resolve(content);
          }
        } catch (e) {
          reject(new Error(`Failed to parse OpenAI response: ${e.message}`));
        }
      });
    });

    req.on('error', reject);
    req.write(data);
    req.end();
  });
}

function buildMedicalPrompt(symptoms, userHistory) {
  const age = userHistory.age || 'unknown';
  const medicalHistory = userHistory.medicalHistory || 'none reported';
  const medications = userHistory.medications || 'none reported';
  
  return `
    Patient Profile:
    - Symptoms: ${symptoms.join(', ')}
    - Age: ${age}
    - Medical History: ${medicalHistory}
    - Current Medications: ${medications}
    - Duration: ${userHistory.duration || 'not specified'}
    - Severity (1-10): ${userHistory.severity || 'not specified'}

    Please provide:
    1. **Differential Diagnosis**: Top 3-5 most likely conditions based on symptoms
    2. **Risk Assessment**: Overall health risk level (Low/Medium/High/Critical)
    3. **Recommended Actions**: Immediate steps the patient should take
    4. **When to Seek Care**: Red flags requiring immediate medical attention
    5. **Home Remedies**: Safe self-care measures while awaiting professional evaluation
    6. **Questions for Doctor**: Important questions to ask a healthcare provider
    7. **Lifestyle Recommendations**: Diet, rest, activity suggestions

    Format response as clear, actionable bullet points. Use professional medical terminology with explanations.
    DISCLAIMER: This is AI-assisted analysis for educational purposes only. Not a substitute for professional medical diagnosis.
  `;
}

// Local AI analysis (fallback when OpenAI not available)
function analyzeSymptomLocally(symptoms, userHistory = {}) {
  const analysis = {
    timestamp: new Date().toISOString(),
    symptoms: symptoms,
    riskLevel: calculateRiskLevel(symptoms),
    possibleConditions: identifyConditions(symptoms),
    recommendations: generateRecommendations(symptoms),
    urgency: getUrgencyLevel(symptoms),
    confidence: 0.75,
    disclaimer: 'AI-assisted analysis for educational purposes. Consult healthcare provider for diagnosis.'
  };

  return analysis;
}

function calculateRiskLevel(symptoms) {
  const criticalSymptoms = ['chest pain', 'shortness of breath', 'severe bleeding', 'loss of consciousness'];
  const hasCritical = symptoms.some(s => criticalSymptoms.some(cs => s.toLowerCase().includes(cs)));
  
  if (hasCritical) return 'CRITICAL';
  if (symptoms.length > 5) return 'HIGH';
  if (symptoms.length > 2) return 'MEDIUM';
  return 'LOW';
}

function identifyConditions(symptoms) {
  const symptomLower = symptoms.map(s => s.toLowerCase());
  const identified = new Set();
  
  Object.entries(MEDICAL_KNOWLEDGE_BASE.symptoms).forEach(([symptom, data]) => {
    if (symptomLower.some(s => s.includes(symptom))) {
      data.conditions.forEach(c => identified.add(c));
    }
  });

  return Array.from(identified).slice(0, 5);
}

function generateRecommendations(symptoms) {
  const recommendations = [];
  
  if (calculateRiskLevel(symptoms) === 'CRITICAL') {
    recommendations.push('🚨 SEEK IMMEDIATE EMERGENCY CARE - Call 911 or visit nearest ER');
  }
  
  recommendations.push('✓ Monitor symptoms closely and track changes');
  recommendations.push('✓ Stay hydrated and get adequate rest');
  recommendations.push('✓ Take over-the-counter medications as needed (consult pharmacist)');
  recommendations.push('✓ Schedule appointment with primary care physician');
  recommendations.push('✓ Avoid self-diagnosis - seek professional medical evaluation');
  
  return recommendations;
}

function getUrgencyLevel(symptoms) {
  const urgency = calculateRiskLevel(symptoms);
  const urgencyMap = {
    CRITICAL: { level: 5, message: 'EMERGENCY - Seek immediate care', timeframe: 'Within minutes' },
    HIGH: { level: 4, message: 'Urgent - See doctor today', timeframe: 'Within hours' },
    MEDIUM: { level: 3, message: 'Soon - Schedule appointment', timeframe: 'Within 1-2 days' },
    LOW: { level: 2, message: 'Monitor - Can wait a few days', timeframe: 'Within 1 week' }
  };
  
  return urgencyMap[urgency];
}

// AI Wellness Profile Generator
function generateWellnessProfile(userData) {
  return {
    name: userData.name,
    age: userData.age,
    riskFactors: identifyRiskFactors(userData),
    healthScore: calculateHealthScore(userData),
    recommendations: generatePersonalizedRecommendations(userData),
    trends: analyzeTrends(userData),
    nextCheckup: calculateNextCheckup(userData)
  };
}

function identifyRiskFactors(userData) {
  const factors = [];
  if (userData.age > 50) factors.push('Age-related risks');
  if (userData.smoker) factors.push('Smoking');
  if (userData.sedentary) factors.push('Low physical activity');
  if (userData.diet === 'poor') factors.push('Poor nutrition');
  if (userData.stress === 'high') factors.push('High stress levels');
  return factors;
}

function calculateHealthScore(userData) {
  let score = 100;
  if (userData.age > 50) score -= 10;
  if (userData.smoker) score -= 20;
  if (userData.sedentary) score -= 15;
  if (userData.diet === 'poor') score -= 10;
  if (userData.recentSymptoms) score -= 15;
  return Math.max(0, score);
}

function generatePersonalizedRecommendations(userData) {
  const recommendations = [];
  if (userData.sedentary) recommendations.push('Increase physical activity to 150 min/week');
  if (userData.diet === 'poor') recommendations.push('Improve diet with more vegetables and whole grains');
  if (userData.stress === 'high') recommendations.push('Practice meditation or yoga for stress relief');
  if (userData.age > 60) recommendations.push('Annual health screening recommended');
  return recommendations;
}

function analyzeTrends(userData) {
  return {
    symptomFrequency: userData.symptomHistory?.length || 0,
    trend: userData.symptomHistory?.length > 5 ? 'increasing' : 'stable',
    lastEpisode: userData.lastSymptomDate || 'none'
  };
}

function calculateNextCheckup(userData) {
  const healthScore = calculateHealthScore(userData);
  if (healthScore < 50) return '2 weeks';
  if (healthScore < 70) return '1 month';
  return '3 months';
}

// AI-powered drug interaction checker
function checkDrugInteractions(medications) {
  // This would integrate with a drug database API in production
  const knownInteractions = {
    'aspirin-warfarin': { severity: 'HIGH', warning: 'Increased bleeding risk' },
    'metformin-alcohol': { severity: 'MEDIUM', warning: 'May cause lactic acidosis' }
  };

  const interactions = [];
  for (let i = 0; i < medications.length; i++) {
    for (let j = i + 1; j < medications.length; j++) {
      const key = `${medications[i].toLowerCase()}-${medications[j].toLowerCase()}`;
      if (knownInteractions[key]) {
        interactions.push({ ...knownInteractions[key], drugs: [medications[i], medications[j]] });
      }
    }
  }
  return interactions;
}

module.exports = {
  callOpenAIAPI,
  analyzeSymptomLocally,
  generateWellnessProfile,
  checkDrugInteractions,
  MEDICAL_KNOWLEDGE_BASE,
  calculateRiskLevel,
  identifyConditions,
  generateRecommendations
};
