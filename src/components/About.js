import React from 'react';
import './About.css';

function About() {
  return (
    <div className="about-page p-3">
      <div className="about-wrapper" style={{ maxWidth: 900, margin: '24px auto', animation: 'fadeInUp 0.6s' }}>
        <h1>About HealthCare Checker</h1>
        <p>
          HealthCare Checker is a lightweight symptom analysis tool designed to help users better understand
          possible causes of common symptoms and provide guidance on when to seek medical care.
        </p>

        <h3>How it works</h3>
        <p>
          You provide some basic information and select the symptoms you're experiencing. The tool matches
          those symptoms against a curated database of conditions and returns likely matches along with
          recommended next steps and precautions.
        </p>

        <h3>Important</h3>
        <p>
          This tool is for informational purposes only. It is not a substitute for professional medical advice,
          diagnosis, or treatment. For any concerning or severe symptoms, please consult a qualified healthcare provider.
        </p>
      </div>
    </div>
  );
}

export default About;
