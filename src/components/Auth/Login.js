import { useState } from 'react';
import './Auth.css';

const API = process.env.REACT_APP_API_URL || 'http://localhost:4000';

function Login({ onLoggedIn, onNeedVerify }) {
  const [form, setForm] = useState({ identifier: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    setError('');
    try {
      const res = await fetch(`${API}/api/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      if (!res.ok) {
        if (data.error === 'phone_not_verified') {
          onNeedVerify && onNeedVerify(form.identifier);
          return;
        }
        throw new Error(data.error || 'Login failed');
      }
      if (data.token) {
        localStorage.setItem('authToken', data.token);
        onLoggedIn && onLoggedIn();
      }
    } catch (err) {
      setError(err.message || err.toString());
    }
  };

  return (
    <div className="auth-page-container">
      <div className="auth-card">
        <h2>Sign In</h2>
        <p>Welcome back! Enter your credentials to continue</p>
        <form onSubmit={submit} className="auth-form">
          <input name="identifier" placeholder="Email or phone" value={form.identifier} onChange={handleChange} required />
          <input name="password" type="password" placeholder="Password" value={form.password} onChange={handleChange} required />
          {error && <div className="auth-error">{error}</div>}
          <div className="auth-actions">
            <button type="submit" className="btn-primary">Sign In</button>
          </div>
        </form>

        <div className="auth-link">
          Don't have an account? <a href="#signup" onClick={(e) => { e.preventDefault(); window.location.hash = '#signup'; }}>Create one here</a>
        </div>
      </div>
    </div>
  );
}

export default Login;
