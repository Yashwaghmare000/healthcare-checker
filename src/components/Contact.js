import React from 'react';
import './Contact.css';

function Contact() {
  return (
    <div className="contact-page p-3">
      <div className="contact-card" style={{ animation: 'fadeInUp 0.6s' }}>
        <h1>Contact</h1>
        <p>
          For feedback, support, or inquiries about HealthCare Checker, please reach out:
        </p>

        <ul className="contact-list">
          <li>Email: <a href="mailto:support@example.com">support@example.com</a></li>
          <li>GitHub: <a href="https://github.com/your-repo">github.com/your-repo</a></li>
          <li>Privacy: Your data is stored locally in your browser and not shared unless you choose to.</li>
        </ul>

        <h3>Contribute</h3>
        <p className="contribute-note">
          Want to improve the disease database, UI, or translations? Open a pull request on the project repository.
        </p>
      </div>
    </div>
  );
}

export default Contact;
