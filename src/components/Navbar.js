import { useTheme } from '../context/ThemeContext';
import './Navbar.css';
import SoundControl from './SoundControl';

function Navbar({ onHome, onNavigate, user, onLogout }) {
  const { isDark, toggleTheme } = useTheme();
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-left">
          <div className="navbar-logo" onClick={onHome}>
            <span className="logo-icon">🏥</span>
            <span className="logo-text">HealthCare Checker</span>
          </div>

          <ul className="nav-menu">
            <li className="nav-item">
              <button className="nav-link" onClick={onHome}>Home</button>
            </li>
            <li className="nav-item dropdown">
              <button className="nav-link">🤖 AI Tools</button>
              <ul className="dropdown-menu">
                <li><button className="dropdown-item" onClick={() => onNavigate && onNavigate('ai-symptom-checker')}>AI Symptom Checker</button></li>
                <li><button className="dropdown-item" onClick={() => onNavigate && onNavigate('ai-dashboard')}>Health Dashboard</button></li>
              </ul>
            </li>
            <li className="nav-item">
              <button className="nav-link" onClick={() => onNavigate && onNavigate('about')}>About</button>
            </li>
            <li className="nav-item">
              <button className="nav-link" onClick={() => onNavigate && onNavigate('disclaimer')}>Disclaimer</button>
            </li>
            <li className="nav-item">
              <button className="nav-link" onClick={() => onNavigate && onNavigate('contact')}>Contact</button>
            </li>
          </ul>
        </div>

        <div className="navbar-right">
          <SoundControl />
          
          <button className="theme-toggle" onClick={toggleTheme} title={isDark ? 'Light mode' : 'Dark mode'}>
            {isDark ? '☀️' : '🌙'}
          </button>

          {!user && (
            <div className="auth-links">
              <button className="nav-link" onClick={() => onNavigate && onNavigate('login')}>Sign In</button>
              <button className="nav-link" onClick={() => onNavigate && onNavigate('signup')}>Sign Up</button>
            </div>
          )}

          {user && (
            <div className="profile-wrapper">
              <button className="profile-button" title={user.name}>
                <span className="profile-avatar">{user.name ? user.name.charAt(0).toUpperCase() : 'U'}</span>
              </button>
              <div className="profile-dropdown">
                <div className="profile-info">
                  <strong>{user.name}</strong>
                  <div className="muted">{user.email || user.phone}</div>
                </div>
                <div className="profile-actions">
                  <button className="btn-small" onClick={() => onNavigate && onNavigate('profile')}>View Profile</button>
                  <button className="btn-small" onClick={onLogout}>Log out</button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
