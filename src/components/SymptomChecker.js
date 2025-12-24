import React, { useState } from 'react';
import './SymptomChecker.css';
import { diseaseDatabase, analyzeSyntoms } from '../utils/diseaseDatabase';

function SymptomChecker({ patientData, onSubmit }) {
  const [selectedSymptoms, setSelectedSymptoms] = useState([]);
  const [duration, setDuration] = useState('');
  const [severity, setSeverity] = useState('');
  const [errors, setErrors] = useState({});

  const allSymptoms = Object.keys(diseaseDatabase).length > 0 
    ? [...new Set(Object.values(diseaseDatabase).flatMap(d => d.symptoms))]
    : [];

  const handleSymptomChange = (symptom) => {
    setSelectedSymptoms(prev => {
      if (prev.includes(symptom)) {
        return prev.filter(s => s !== symptom);
      } else {
        return [...prev, symptom];
      }
    });
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (selectedSymptoms.length === 0) {
      newErrors.symptoms = 'Please select at least one symptom';
    }
    if (!duration) {
      newErrors.duration = 'Please specify symptom duration';
    }
    if (!severity) {
      newErrors.severity = 'Please rate the severity';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (validateForm()) {
      const diseases = analyzeSyntoms(selectedSymptoms);
      onSubmit(selectedSymptoms, diseases, duration, severity);
    }
  };

  return (
    <div className="symptom-checker-container">
      <div className="checker-wrapper">
        <div className="checker-header">
          <h1>🩺 Symptom Assessment</h1>
          <p>Welcome, {patientData.name}! Please describe your symptoms</p>
        </div>

        <form onSubmit={handleSubmit} className="symptom-form">
          <div className="form-section">
            <h2>Select Your Symptoms</h2>
            {errors.symptoms && <p className="error-message">{errors.symptoms}</p>}
            
            <div className="symptoms-grid">
              {allSymptoms.map((symptom, index) => (
                <label key={index} className="symptom-checkbox">
                  <input
                    type="checkbox"
                    checked={selectedSymptoms.includes(symptom)}
                    onChange={() => handleSymptomChange(symptom)}
                  />
                  <span className="checkmark"></span>
                  <span className="symptom-label">{symptom}</span>
                </label>
              ))}
            </div>

            {selectedSymptoms.length > 0 && (
              <div className="selected-symptoms">
                <h3>Selected Symptoms ({selectedSymptoms.length}):</h3>
                <div className="symptom-tags">
                  {selectedSymptoms.map((symptom, index) => (
                    <span key={index} className="symptom-tag">
                      {symptom}
                      <button
                        type="button"
                        onClick={() => handleSymptomChange(symptom)}
                        className="tag-close"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="duration">How long have you had these symptoms? *</label>
              <select
                id="duration"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className={errors.duration ? 'error' : ''}
              >
                <option value="">Select Duration</option>
                <option value="lessThan24Hours">Less than 24 hours</option>
                <option value="1to7Days">1-7 days</option>
                <option value="1to4Weeks">1-4 weeks</option>
                <option value="1to3Months">1-3 months</option>
                <option value="moreThan3Months">More than 3 months</option>
              </select>
              {errors.duration && <span className="error-message">{errors.duration}</span>}
            </div>

            <div className="form-group">
              <label htmlFor="severity">Severity Level *</label>
              <select
                id="severity"
                value={severity}
                onChange={(e) => setSeverity(e.target.value)}
                className={errors.severity ? 'error' : ''}
              >
                <option value="">Select Severity</option>
                <option value="mild">Mild - Uncomfortable but manageable</option>
                <option value="moderate">Moderate - Affecting daily activities</option>
                <option value="severe">Severe - Very painful or limiting</option>
              </select>
              {errors.severity && <span className="error-message">{errors.severity}</span>}
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn-analyze">
              Analyze Symptoms
            </button>
          </div>
        </form>

        <div className="info-box">
          <h3>💡 Tips:</h3>
          <ul>
            <li>Select all symptoms you're currently experiencing</li>
            <li>Be as accurate as possible for better results</li>
            <li>If symptoms are severe, seek immediate medical help</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default SymptomChecker;
