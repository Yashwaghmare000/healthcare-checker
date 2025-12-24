import { useState } from 'react';
import './Auth.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function Signup({ onSignedUp }) {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '' });
  const [error, setError] = useState('');
  const [otp, setOtp] = useState(null);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const clearForm = () => {
    setForm({ name: '', email: '', phone: '', password: '' });
    setError('');
    setOtp(null);
  };

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      // Normalize phone: if 10 digits assume Indian number and prefix +91
      const payload = { ...form };
      if (payload.phone && /^\d{10}$/.test(payload.phone)) {
        payload.phone = '+91' + payload.phone;
      }

      const res = await fetch(`${API}/api/signup`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data && data.error ? data.error : `Request failed (${res.status})`;
        throw new Error(msg);
      }
      // For dev: API returns OTP if phone provided
      if (data.otp) setOtp(data.otp);
      onSignedUp && onSignedUp(form.phone || form.email);
    } catch (err) {
      // Show error but keep the form so user can correct it.
      // If it's a network error (Failed to fetch) give a clearer hint.
      console.error('Signup error:', err);
      const message = (err && err.message) ? err.message : String(err);
      if (/failed to fetch/i.test(message) || /networkerror/i.test(message) || /failed to fetch/i.test((err && err.toString()) || '')) {
        setError(`Cannot reach backend at ${API}. Start the auth server (server/index.js) and ensure it is listening. (${message})`);
      } else {
        setError(message);
      }
      setOtp(null);
    }
  };

  const checkBackend = async () => {
    setError('');
    try {
      const r = await fetch(`${API}/api/health`);
      if (!r.ok) throw new Error(`health check ${r.status}`);
      const j = await r.json();
      if (j && j.ok) setError(`Backend reachable at ${API} (ok)`);
      else setError(`Backend responded but returned unexpected payload`);
    } catch (e) {
      console.error('Health check error:', e);
      setError(`Backend health check failed: ${e.message || e}`);
    }
  };

  const handleResend = async () => {
    setError('');
    try {
      const identifier = form.email || form.phone;
      const res = await fetch(`${API}/api/resend-otp`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ identifier })
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || 'Failed to resend');
      if (data.otp) setOtp(data.otp);
      setError('OTP resent — check your phone or email');
    } catch (err) {
      setError(err.message || err.toString());
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <h2>Create Account</h2>
        <p>Join HealthCare Checker to get personalized symptom assessments</p>
        <form onSubmit={submit} className="auth-form">
          <input name="name" placeholder="Full name" value={form.name} onChange={handleChange} required />
          <input name="email" placeholder="Email (optional)" value={form.email} onChange={handleChange} />
          <input name="phone" placeholder="Phone (optional)" value={form.phone} onChange={handleChange} />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          {error && (
            <>
              <div className="auth-error">{error}</div>
              <div style={{ marginTop: 8 }}>
                <button type="button" className="btn-secondary" onClick={checkBackend}>Test backend</button>
              </div>
            </>
          )}
          <div className="auth-actions">
            <button type="submit" className="btn-primary">Create Account</button>
            <button type="button" className="btn-secondary" onClick={clearForm}>Clear</button>
          </div>
        </form>

        {/* Show account exists actions when server indicates already-in-use */}
        {error && /already in use/i.test(error) && (
          <div style={{ marginTop: 12 }}>
            <button className="btn-secondary" onClick={() => window.location.hash = '#signin'}>Sign in</button>
            <button className="btn-primary" style={{ marginLeft: 8 }} onClick={handleResend}>Resend verification code</button>
          </div>
        )}

        {otp && (
          <div className="auth-otp">
            <p><strong>Development OTP:</strong> {otp}</p>
            <p>Use this code to verify your phone number on the verification screen.</p>
          </div>
        )}

        <div className="auth-link">
          Already have an account? <a href="#signin" onClick={(e) => { e.preventDefault(); window.location.hash = '#signin'; }}>Sign in here</a>
        </div>
      </div>
    </div>
  );
}

export default Signup;
