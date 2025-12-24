import { useEffect, useState } from 'react';
import './Auth.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function VerifyPhone({ identifier, otp, onVerified }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [timeLeft, setTimeLeft] = useState(60); // 1 minute = 60 seconds
  const [isExpired, setIsExpired] = useState(false);

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      setIsExpired(true);
      return;
    }

    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          setIsExpired(true);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft]);

  const submit = async (e) => {
    e.preventDefault();
    setError('');

    if (isExpired) {
      setError('Verification code has expired. Please sign up again.');
      return;
    }

    try {
      const res = await fetch(`${API}/api/verify-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier: identifier, otp: code })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Verification failed');
      if (data.token) {
        localStorage.setItem('authToken', data.token);
        onVerified && onVerified();
      }
    } catch (err) {
      setError(err.message || err.toString());
    }
  };

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <h2>Verify Email</h2>
        <p>We sent a 6-digit verification code to <strong>{identifier}</strong>. Enter it below:</p>
        
        <div className={`auth-timer ${isExpired ? 'expired' : timeLeft <= 10 ? 'warning' : ''}`}>
          ⏱️ Time remaining: <strong>{formatTime(timeLeft)}</strong>
        </div>

        <form onSubmit={submit} className="auth-form">
          <input 
            value={code} 
            onChange={(e) => setCode(e.target.value.replace(/\D/g, '').slice(0, 6))} 
            placeholder="Enter 6-digit code" 
            maxLength="6" 
            required 
            disabled={isExpired}
          />
          {error && <div className="auth-error">{error}</div>}
          {otp && (
            <div className="auth-otp">
              <strong>Dev Mode:</strong> Code is: {otp}
            </div>
          )}
          <div className="auth-actions">
            <button type="submit" className="btn-primary" disabled={isExpired}>
              {isExpired ? 'Code Expired' : 'Verify'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default VerifyPhone;
