import React from 'react';
import './Results.css';

function Results({ patientData, symptoms, diseases, onNewCheckup }) {
  const getUrgencyLevel = (severity) => {
    if (severity === 'severe') return 'URGENT';
    if (severity === 'moderate') return 'MODERATE';
    return 'MILD';
  };

  const getUrgencyColor = (severity) => {
    if (severity === 'severe') return '#dc3545';
    if (severity === 'moderate') return '#ffc107';
    return '#28a745';
  };

  return (
    <div className="results-container">
      <div className="results-wrapper">
        <div className="results-header">
          <h1>📊 Your Assessment Results</h1>
          <p>Analysis for {patientData.name}, Age {patientData.age} ({patientData.gender})</p>
        </div>

        {/* Patient Summary */}
        <div className="patient-summary">
          <div className="summary-item">
            <span className="label">Name:</span>
            <span className="value">{patientData.name}</span>
          </div>
          <div className="summary-item">
            <span className="label">Age:</span>
            <span className="value">{patientData.age} years</span>
          </div>
          <div className="summary-item">
            <span className="label">Gender:</span>
            <span className="value">{patientData.gender}</span>
          </div>
          {patientData.bloodType && (
            <div className="summary-item">
              <span className="label">Blood Type:</span>
              <span className="value">{patientData.bloodType}</span>
            </div>
          )}
        </div>

        {/* Symptoms Summary */}
        <div className="symptoms-summary">
          <h2>Reported Symptoms</h2>
          <div className="symptom-list">
            {symptoms.map((symptom, index) => (
              <div key={index} className="symptom-item">
                <span className="symptom-badge">✓</span>
                <span>{symptom}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Results */}
        <div className="results-section">
          <h2>Possible Conditions</h2>
          
          {diseases && diseases.length > 0 ? (
            <div className="diseases-list">
              {diseases.map((disease, index) => (
                <div key={index} className="disease-card">
                  <div className="disease-header">
                    <h3>{disease.name}</h3>
                    <div className="match-rate">
                      <div className="match-bar">
                        <div 
                          className="match-fill" 
                          style={{ width: `${disease.matchPercentage}%` }}
                        ></div>
                      </div>
                      <span className="match-text">{disease.matchPercentage}% match</span>
                    </div>
                  </div>

                  <div className="disease-content">
                    <div className="disease-section">
                      <h4>Description</h4>
                      <p>{disease.description}</p>
                    </div>

                    <div className="disease-section">
                      <h4>Common Symptoms</h4>
                      <div className="symptom-tags">
                        {disease.symptoms.map((sym, idx) => (
                          <span 
                            key={idx} 
                            className={`tag ${symptoms.includes(sym) ? 'matched' : ''}`}
                          >
                            {sym}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="disease-section">
                      <h4>Risk Factors</h4>
                      <ul className="risk-list">
                        {disease.riskFactors.map((factor, idx) => (
                          <li key={idx}>{factor}</li>
                        ))}
                      </ul>
                    </div>

                    <div className="disease-section">
                      <h4>When to Seek Help</h4>
                      <p className="warning-text">{disease.whenToSeekHelp}</p>
                    </div>

                    <div className="disease-section">
                      <h4>General Recommendations</h4>
                      <ul className="recommendations-list">
                        {disease.recommendations.map((rec, idx) => (
                          <li key={idx}>{rec}</li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {disease.urgency && (
                    <div 
                      className="urgency-indicator"
                      style={{ borderLeftColor: getUrgencyColor(disease.urgency) }}
                    >
                      <span className="urgency-label">
                        {getUrgencyLevel(disease.urgency)} CONCERN
                      </span>
                    </div>
                  )}
                </div>
              ))}
            </div>
          ) : (
            <div className="no-results">
              <p>⚠️ No specific conditions matched your symptoms.</p>
              <p>Please consult with a healthcare provider for proper diagnosis.</p>
            </div>
          )}
        </div>

        {/* Important Disclaimer */}
        <div className="disclaimer">
          <h3>⚠️ Important Disclaimer</h3>
          <p>
            This assessment is for informational purposes only and should not be considered as medical advice.
            It is not a substitute for professional medical diagnosis or treatment. Always consult with a qualified
            healthcare provider for proper diagnosis and treatment of your symptoms.
          </p>
          <p>
            If you experience severe symptoms such as chest pain, difficulty breathing, severe allergic reactions,
            or any other life-threatening condition, please seek immediate emergency medical help.
          </p>
        </div>

        {/* Actions */}
        <div className="results-actions">
          <button className="btn-new-checkup" onClick={onNewCheckup}>
            Start New Checkup
          </button>
          <button className="btn-print" onClick={() => window.print()}>
            Print Results
          </button>
        </div>
      </div>
    </div>
  );
}

export default Results;
