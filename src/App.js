import React, { useState } from 'react';
import './App.css';
import Navbar from './components/Navbar';
import Home from './components/Home';
import PatientForm from './components/PatientForm';
import SymptomChecker from './components/SymptomChecker';
import Results from './components/Results';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [patientData, setPatientData] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [results, setResults] = useState(null);

  const handleStartCheckup = () => {
    setCurrentPage('patientForm');
    setPatientData(null);
    setSymptoms([]);
    setResults(null);
  };

  const handlePatientFormSubmit = (data) => {
    setPatientData(data);
    setCurrentPage('symptoms');
  };

  const handleSymptomSubmit = (selectedSymptoms, diseases) => {
    setSymptoms(selectedSymptoms);
    setResults(diseases);
    setCurrentPage('results');
  };

  const handleNewCheckup = () => {
    setCurrentPage('home');
    setPatientData(null);
    setSymptoms([]);
    setResults(null);
  };

  return (
    <div className="App">
      <Navbar onHome={handleNewCheckup} />
      
      <div className="app-content">
        {currentPage === 'home' && <Home onStartCheckup={handleStartCheckup} />}
        {currentPage === 'patientForm' && <PatientForm onSubmit={handlePatientFormSubmit} />}
        {currentPage === 'symptoms' && patientData && (
          <SymptomChecker patientData={patientData} onSubmit={handleSymptomSubmit} />
        )}
        {currentPage === 'results' && results && (
          <Results 
            patientData={patientData} 
            symptoms={symptoms} 
            diseases={results}
            onNewCheckup={handleNewCheckup}
          />
        )}
      </div>
    </div>
  );
}

export default App;
