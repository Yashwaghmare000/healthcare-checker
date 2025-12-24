import { useEffect, useState } from 'react';
import './Home.css';

function Home({ onStartCheckup }) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      title: 'Welcome to HealthCare Checker',
      description: 'Your personal AI-powered symptom analysis tool',
      icon: '🏥',
      color: '#667eea'
    },
    {
      id: 2,
      title: 'Advanced AI Analysis',
      description: 'AI-driven symptom analysis with machine learning',
      icon: '🤖',
      color: '#764ba2'
    },
    {
      id: 3,
      title: 'Health Intelligence',
      description: 'Personalized wellness profiles and health insights',
      icon: '📊',
      color: '#f093fb'
    },
    {
      id: 4,
      title: 'Drug Interaction Checker',
      description: 'Safe medication management with AI verification',
      icon: '💊',
      color: '#4facfe'
    },
    {
      id: 5,
      title: 'Professional Guidance',
      description: 'Know when to seek professional medical help',
      icon: '👨‍⚕️',
      color: '#43e97b'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <div className="home">
      {/* Hero Section with Carousel */}
      <div className="carousel-container">
        <div className="carousel">
          {slides.map((slide, index) => (
            <div
              key={slide.id}
              className={`carousel-slide ${index === currentSlide ? 'active' : ''}`}
              style={{ backgroundColor: slide.color }}
            >
              <div className="slide-content">
                <div className="slide-icon">{slide.icon}</div>
                <h2 className="slide-title">{slide.title}</h2>
                <p className="slide-description">{slide.description}</p>
              </div>
            </div>
          ))}
        </div>

        <button className="carousel-btn prev" onClick={prevSlide}>❮</button>
        <button className="carousel-btn next" onClick={nextSlide}>❯</button>

        <div className="carousel-indicators">
          {slides.map((_, index) => (
            <button
              key={index}
              className={`indicator ${index === currentSlide ? 'active' : ''}`}
              onClick={() => setCurrentSlide(index)}
            />
          ))}
        </div>
      </div>

      {/* Features Section */}
      <section className="features">
        <h2>Why Choose Us?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🤖</div>
            <h3>AI-Powered</h3>
            <p>Advanced machine learning for accurate symptom analysis</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💡</div>
            <h3>Smart Insights</h3>
            <p>AI-generated health recommendations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Privacy Protected</h3>
            <p>Your health data is completely private</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📱</div>
            <h3>Easy to Use</h3>
            <p>Simple and intuitive user interface</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💊</div>
            <h3>Drug Checker</h3>
            <p>AI-powered medication interaction detection</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Health Tracking</h3>
            <p>Monitor your wellness over time</p>
          </div>
        </div>
      </section>

      {/* AI Features Highlight */}
      <section className="ai-features">
        <h2>🚀 Cutting-Edge AI Features</h2>
        <div className="ai-features-grid">
          <div className="ai-feature-item">
            <div className="ai-icon">🧠</div>
            <h3>AI Symptom Analyzer</h3>
            <p>Intelligent symptom analysis using advanced machine learning models and medical knowledge bases.</p>
          </div>
          <div className="ai-feature-item">
            <div className="ai-icon">📊</div>
            <h3>Smart Dashboard</h3>
            <p>Real-time health insights, wellness scoring, and personalized recommendations powered by AI.</p>
          </div>
          <div className="ai-feature-item">
            <div className="ai-icon">💊</div>
            <h3>Drug Safety</h3>
            <p>AI-powered drug interaction checker to ensure medication safety and compatibility.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Check Your Symptoms?</h2>
          <p>Start your health assessment now with just a few clicks</p>
          <button className="cta-button" onClick={onStartCheckup}>
            Start Health Checkup
          </button>
        </div>
      </section>

      {/* Info Section */}
      <section id="about" className="info-section">
        <h2>About HealthCare Checker</h2>
        <p>
          HealthCare Checker is an AI-powered symptom analysis tool designed to help you understand
          your health better. It analyzes your symptoms and provides possible conditions and recommendations
          for when to seek professional medical help.
        </p>
        <p className="warning">
          ⚠️ <strong>Important Disclaimer:</strong> This tool is for informational purposes only and should
          not be used as a substitute for professional medical advice. Always consult with a qualified healthcare
          provider for diagnosis and treatment.
        </p>
      </section>
    </div>
  );
}

export default Home;
