import React from 'react';
import './Navbar.css';

function Navbar({ onHome }) {
  return (
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo" onClick={onHome}>
          <span className="logo-icon">🏥</span>
          <span className="logo-text">HealthCare Checker</span>
        </div>
        
        <ul className="nav-menu">
          <li className="nav-item">
            <button className="nav-link" onClick={onHome}>Home</button>
          </li>
          <li className="nav-item">
            <a href="#about" className="nav-link">About</a>
          </li>
          <li className="nav-item">
            <a href="#disclaimer" className="nav-link">Disclaimer</a>
          </li>
          <li className="nav-item">
            <a href="#contact" className="nav-link">Contact</a>
          </li>
        </ul>
      </div>
    </nav>
  );
}

export default Navbar;
