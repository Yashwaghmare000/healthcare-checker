import { useEffect, useState } from 'react';
import './App.css';
import About from './components/About';
import AIDashboard from './components/AIDashboard';
import AISymptomChecker from './components/AISymptomChecker';
import Login from './components/Auth/Login';
import Signup from './components/Auth/Signup';
import VerifyPhone from './components/Auth/VerifyPhone';
import Contact from './components/Contact';
import Home from './components/Home';
import Navbar from './components/Navbar';
import PatientForm from './components/PatientForm';
import Results from './components/Results';
import SymptomChecker from './components/SymptomChecker';
import { ThemeProvider } from './context/ThemeContext';
import soundService from './services/soundService';
import './styles/theme.css';

function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [patientData, setPatientData] = useState(null);
  const [symptoms, setSymptoms] = useState([]);
  const [results, setResults] = useState(null);
  const [resultMeta, setResultMeta] = useState({ duration: '', severity: '' });
  const [currentUser, setCurrentUser] = useState(null);
  const [pendingVerificationIdentifier, setPendingVerificationIdentifier] = useState(null);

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

  const handleSymptomSubmit = (selectedSymptoms, diseases, duration, severity) => {
    setSymptoms(selectedSymptoms);
    setResults(diseases);
    // store severity/duration in results state if needed
    setCurrentPage('results');
    setResultMeta({ duration: duration || '', severity: severity || '' });
  };

  const handleNavigate = (page) => {
    // Play transition sound
    soundService.playTransitionSound();
    setCurrentPage(page);
  };

  const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

  const loadUserFromToken = async () => {
    const token = localStorage.getItem('authToken');
    if (!token) return;
    try {
      const res = await fetch(`${API}/api/me`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      const data = await res.json();
      if (res.ok && data.user) setCurrentUser(data.user);
      else {
        localStorage.removeItem('authToken');
        setCurrentUser(null);
      }
    } catch (e) {
      localStorage.removeItem('authToken');
      setCurrentUser(null);
    }
  };

  useEffect(() => {
    loadUserFromToken();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const handleLoggedIn = async () => {
    await loadUserFromToken();
    setCurrentPage('home');
  };

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    setCurrentUser(null);
    setCurrentPage('home');
  };

  const handleNewCheckup = () => {
    setCurrentPage('home');
    setPatientData(null);
    setSymptoms([]);
    setResults(null);
  };

  return (
    <ThemeProvider>
      <div className="App">
        <Navbar onHome={handleNewCheckup} onNavigate={handleNavigate} user={currentUser} onLogout={handleLogout} />
        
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
            duration={resultMeta.duration}
            severity={resultMeta.severity}
            onNewCheckup={handleNewCheckup}
          />
        )}

        {currentPage === 'ai-symptom-checker' && <AISymptomChecker />}
        {currentPage === 'ai-dashboard' && <AIDashboard user={currentUser} />}

        {currentPage === 'about' && <About />}
        {currentPage === 'contact' && <Contact />}
        {currentPage === 'login' && (
          <Login onLoggedIn={handleLoggedIn} onNeedVerify={(id) => { setPendingVerificationIdentifier(id); setCurrentPage('verify'); }} />
        )}

        {currentPage === 'signup' && (
          <Signup onSignedUp={(id) => { setPendingVerificationIdentifier(id); setCurrentPage('verify'); }} />
        )}

        {currentPage === 'verify' && (
          <VerifyPhone identifier={pendingVerificationIdentifier} onVerified={handleLoggedIn} />
        )}
        {currentPage === 'disclaimer' && (
          <div className="disclaimer-page p-3">
            <div className="card">
              <h2>Disclaimer</h2>
              <p>
                This tool provides informational symptom analysis and is not a replacement for professional medical advice.
                If you have severe symptoms, seek emergency care immediately.
              </p>
            </div>
          </div>
        )}
        </div>
      </div>
    </ThemeProvider>
  );
}

export default App;
