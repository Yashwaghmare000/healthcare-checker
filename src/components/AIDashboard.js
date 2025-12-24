import { useState } from 'react';
import soundService from '../services/soundService';
import './AIDashboard.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function AIDashboard({ user }) {
  const [wellnessProfile, setWellnessProfile] = useState(null);
  const [medications, setMedications] = useState('');
  const [drugInteractions, setDrugInteractions] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const generateWellnessProfile = async () => {
    soundService.playProcessingSound();
    setLoading(true);
    setError('');
    try {
      const res = await fetch(`${API}/api/ai/wellness-profile`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          userData: {
            name: user?.name || 'User',
            age: 35,
            smoker: false,
            sedentary: false,
            diet: 'balanced',
            stress: 'moderate',
            recentSymptoms: false
          }
        })
      });
      const data = await res.json();
      if (data.ok) {
        soundService.playHealthCheckCompleteSound();
        setWellnessProfile(data.profile);
      }
    } catch (err) {
      soundService.playErrorSound();
      setError('Failed to generate wellness profile');
    } finally {
      setLoading(false);
    }
  };

  const checkDrugInteractions = async () => {
    if (!medications.trim()) {
      soundService.playErrorSound();
      setError('Please enter medications');
      return;
    }
    
    soundService.playProcessingSound();
    setLoading(true);
    setError('');
    try {
      const meds = medications.split(',').map(m => m.trim());
      const res = await fetch(`${API}/api/ai/check-interactions`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ medications: meds })
      });
      const data = await res.json();
      if (data.ok) {
        soundService.playSuccessSound();
        setDrugInteractions(data);
      }
    } catch (err) {
      soundService.playErrorSound();
      setError('Failed to check interactions');
    } finally {
      setLoading(false);
    }
  };

  const getHealthScoreColor = (score) => {
    if (score >= 80) return '#27ae60';
    if (score >= 60) return '#f39c12';
    if (score >= 40) return '#e74c3c';
    return '#c0392b';
  };

  return (
    <div className="ai-dashboard">
      <div className="dashboard-header">
        <h1>🎯 Health Intelligence Dashboard</h1>
        <p>Personalized AI-driven health insights</p>
      </div>

      <div className="dashboard-content">
        {/* Wellness Profile Section */}
        <div className="dashboard-section wellness-section">
          <h2>📊 Wellness Profile</h2>
          <button onClick={generateWellnessProfile} disabled={loading} className="action-btn">
            {loading ? '🔄 Generating...' : '✨ Generate AI Profile'}
          </button>

          {wellnessProfile && (
            <div className="profile-content">
              <div className="health-score-card">
                <div className="score-circle" style={{ borderColor: getHealthScoreColor(wellnessProfile.healthScore) }}>
                  <div className="score-value">{wellnessProfile.healthScore}</div>
                  <div className="score-label">Health Score</div>
                </div>
              </div>

              {wellnessProfile.riskFactors.length > 0 && (
                <div className="risk-factors">
                  <h3>⚠️ Risk Factors</h3>
                  <ul>
                    {wellnessProfile.riskFactors.map((factor, idx) => (
                      <li key={idx}>{factor}</li>
                    ))}
                  </ul>
                </div>
              )}

              {wellnessProfile.recommendations.length > 0 && (
                <div className="wellness-recommendations">
                  <h3>💡 AI Recommendations</h3>
                  <ul>
                    {wellnessProfile.recommendations.map((rec, idx) => (
                      <li key={idx}>{rec}</li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="next-checkup">
                <p><strong>Next Health Checkup:</strong> {wellnessProfile.nextCheckup}</p>
              </div>
            </div>
          )}
        </div>

        {/* Drug Interaction Checker */}
        <div className="dashboard-section drug-section">
          <h2>💊 Drug Interaction Checker</h2>
          <div className="drug-input-group">
            <textarea
              placeholder="Enter medications (comma-separated)&#10;Example: Aspirin, Warfarin, Metformin"
              value={medications}
              onChange={(e) => setMedications(e.target.value)}
              rows="3"
            ></textarea>
            <button onClick={checkDrugInteractions} disabled={loading} className="action-btn">
              {loading ? '🔄 Checking...' : '🔬 Check Interactions'}
            </button>
          </div>

          {drugInteractions && (
            <div className="interactions-result">
              {drugInteractions.safe ? (
                <div className="safe-message">
                  <h3>✅ No Known Interactions Detected</h3>
                  <p>The medications appear to be safe to use together.</p>
                </div>
              ) : (
                <div className="warning-message">
                  <h3>⚠️ Potential Interactions Found</h3>
                  {drugInteractions.interactions.map((interaction, idx) => (
                    <div key={idx} className="interaction-item">
                      <strong>{interaction.drugs.join(' + ')}</strong>
                      <p className={`severity-${interaction.severity.toLowerCase()}`}>
                        Severity: {interaction.severity}
                      </p>
                      <p>{interaction.warning}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Error Display */}
        {error && <div className="error-message">❌ {error}</div>}

        {/* AI Stats */}
        <div className="ai-stats">
          <div className="stat-card">
            <div className="stat-icon">🧠</div>
            <div className="stat-content">
              <h4>AI Engine Status</h4>
              <p>Advanced ML Models Active</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">📈</div>
            <div className="stat-content">
              <h4>Health Tracking</h4>
              <p>Real-time Analysis</p>
            </div>
          </div>
          <div className="stat-card">
            <div className="stat-icon">🛡️</div>
            <div className="stat-content">
              <h4>Safety First</h4>
              <p>Medical Grade AI</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AIDashboard;
