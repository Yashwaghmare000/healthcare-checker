import { useEffect, useState } from 'react';
import soundService from '../services/soundService';
import './AISymptomChecker.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function AISymptomChecker() {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [customSymptom, setCustomSymptom] = useState('');
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [knowledgeBase, setKnowledgeBase] = useState(null);
  const [userAge, setUserAge] = useState('');
  const [medicalHistory, setMedicalHistory] = useState('');

  const COMMON_SYMPTOMS = ['Fever', 'Cough', 'Headache', 'Fatigue', 'Sore Throat', 'Body Ache', 'Shortness of Breath', 'Chest Pain'];

  useEffect(() => {
    // Fetch medical knowledge base on component mount
    fetchKnowledgeBase();
  }, []);

  const fetchKnowledgeBase = async () => {
    try {
      const res = await fetch(`${API}/api/ai/knowledge-base`);
      const data = await res.json();
      if (data.ok) setKnowledgeBase(data.knowledgeBase);
    } catch (err) {
      console.error('Failed to fetch knowledge base:', err);
    }
  };

  const handleSymptomToggle = (symptom) => {
    soundService.playClickSound();
    if (selectedSymptoms.includes(symptom)) {
      setSelectedSymptoms(selectedSymptoms.filter(s => s !== symptom));
    } else {
      setSelectedSymptoms([...selectedSymptoms, symptom]);
    }
  };

  const handleAddCustomSymptom = () => {
    if (customSymptom.trim() && !selectedSymptoms.includes(customSymptom)) {
      soundService.playNotificationSound();
      setSelectedSymptoms([...selectedSymptoms, customSymptom.trim()]);
      setCustomSymptom('');
    }
  };

  const analyzeSymptoms = async () => {
    if (selectedSymptoms.length === 0) {
      soundService.playErrorSound();
      setError('Please select at least one symptom');
      return;
    }

    soundService.playProcessingSound();
    setLoading(true);
    setError('');
    setAnalysis(null);

    try {
      const res = await fetch(`${API}/api/ai/analyze-symptoms`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          symptoms: selectedSymptoms,
          userHistory: {
            age: userAge,
            medicalHistory: medicalHistory,
            duration: '2-3 days',
            severity: 6
          }
        })
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Analysis failed');
      
      soundService.playSuccessSound();
      setAnalysis(data.analysis);
    } catch (err) {
      soundService.playErrorSound();
      setError(err.message || 'Failed to analyze symptoms');
    } finally {
      setLoading(false);
    }
  };

  const getRiskColor = (riskLevel) => {
    const colors = {
      'LOW': '#27ae60',
      'MEDIUM': '#f39c12',
      'HIGH': '#e74c3c',
      'CRITICAL': '#c0392b'
    };
    return colors[riskLevel] || '#95a5a6';
  };

  return (
    <div className="ai-symptom-checker">
      <div className="checker-header">
        <h1>🤖 AI-Powered Symptom Analyzer</h1>
        <p>Advanced medical analysis powered by artificial intelligence</p>
      </div>

      <div className="checker-container">
        {/* User Information */}
        <div className="user-info-section">
          <h2>About You</h2>
          <div className="form-row">
            <input
              type="number"
              placeholder="Your age (optional)"
              value={userAge}
              onChange={(e) => setUserAge(e.target.value)}
              min="0"
              max="120"
            />
            <input
              type="text"
              placeholder="Medical history (e.g., asthma, diabetes)"
              value={medicalHistory}
              onChange={(e) => setMedicalHistory(e.target.value)}
            />
          </div>
        </div>

        {/* Symptom Selection */}
        <div className="symptom-section">
          <h2>Select Your Symptoms</h2>
          
          <div className="symptom-buttons">
            {COMMON_SYMPTOMS.map(symptom => (
              <button
                key={symptom}
                className={`symptom-btn ${selectedSymptoms.includes(symptom) ? 'active' : ''}`}
                onClick={() => handleSymptomToggle(symptom)}
              >
                {symptom}
              </button>
            ))}
          </div>

          <div className="custom-symptom">
            <input
              type="text"
              placeholder="Add custom symptom..."
              value={customSymptom}
              onChange={(e) => setCustomSymptom(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleAddCustomSymptom()}
            />
            <button onClick={handleAddCustomSymptom}>+ Add</button>
          </div>

          {selectedSymptoms.length > 0 && (
            <div className="selected-symptoms">
              <h3>Selected Symptoms:</h3>
              <div className="symptom-tags">
                {selectedSymptoms.map(symptom => (
                  <span key={symptom} className="symptom-tag">
                    {symptom}
                    <button onClick={() => handleSymptomToggle(symptom)}>×</button>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Analyze Button */}
        <button 
          className="analyze-btn" 
          onClick={analyzeSymptoms}
          disabled={loading || selectedSymptoms.length === 0}
        >
          {loading ? '🔄 Analyzing...' : '🔬 Analyze with AI'}
        </button>

        {error && <div className="error-message">❌ {error}</div>}

        {/* Analysis Results */}
        {analysis && (
          <div className="analysis-results">
            <div className="result-card">
              <div className="risk-indicator" style={{ borderLeftColor: getRiskColor(analysis.riskLevel) }}>
                <h3>Overall Risk Level</h3>
                <div className="risk-level" style={{ color: getRiskColor(analysis.riskLevel) }}>
                  {analysis.riskLevel}
                </div>
                <p className="urgency">{analysis.urgency.message}</p>
                <p className="timeframe">Timeframe: {analysis.urgency.timeframe}</p>
              </div>
            </div>

            <div className="result-card">
              <h3>🏥 Possible Conditions</h3>
              <ul className="conditions-list">
                {analysis.possibleConditions.map((condition, idx) => (
                  <li key={idx} className="condition-item">{condition.toUpperCase()}</li>
                ))}
              </ul>
            </div>

            <div className="result-card">
              <h3>✅ Recommendations</h3>
              <ul className="recommendations-list">
                {analysis.recommendations.map((rec, idx) => (
                  <li key={idx}>{rec}</li>
                ))}
              </ul>
            </div>

            <div className="disclaimer">
              <p>⚠️ {analysis.disclaimer}</p>
              <p><strong>Confidence Level:</strong> {(analysis.confidence * 100).toFixed(0)}%</p>
              <p><strong>Analysis Type:</strong> AI-Assisted (Not a replacement for professional diagnosis)</p>
            </div>
          </div>
        )}

        {/* Knowledge Base Info */}
        {knowledgeBase && (
          <div className="knowledge-section">
            <h3>📚 AI Knowledge Base</h3>
            <p>This AI system has knowledge of {Object.keys(knowledgeBase.symptoms).length} common symptoms and {Object.keys(knowledgeBase.conditions).length} medical conditions.</p>
          </div>
        )}
      </div>
    </div>
  );
}

export default AISymptomChecker;
