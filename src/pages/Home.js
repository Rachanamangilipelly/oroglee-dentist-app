import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

const features = [
  { icon: '🔍', title: 'Find Specialists', desc: 'Browse verified dentists by specialization, location, and availability.' },
  { icon: '📅', title: 'Easy Booking', desc: 'Book appointments in seconds with our simple, hassle-free form.' },
  { icon: '📲', title: 'Track Status', desc: 'Use your confirmation code to track appointment status anytime.' },
  { icon: '⭐', title: 'Trusted Reviews', desc: 'Read real patient reviews before choosing your dentist.' },
];

const specializations = [
  { name: 'Orthodontist', icon: '🦷', desc: 'Braces & teeth alignment' },
  { name: 'Endodontist', icon: '🔬', desc: 'Root canal treatment' },
  { name: 'Periodontist', icon: '🩺', desc: 'Gum disease treatment' },
  { name: 'Oral Surgeon', icon: '⚕️', desc: 'Tooth extractions & surgery' },
  { name: 'Pediatric Dentist', icon: '👶', desc: 'Kids dental care' },
  { name: 'Prosthodontist', icon: '💎', desc: 'Crowns, bridges & implants' },
];

const Home = () => {
  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="hero-bg-pattern"></div>
        <div className="hero-content container">
          <div className="hero-badge">🦷 Trusted by 10,000+ patients</div>
          <h1 className="hero-title">
            Your Smile Deserves
            <br />
            <span className="hero-highlight">Expert Care</span>
          </h1>
          <p className="hero-subtitle">
            Find the best dentists in your city. Book appointments online in minutes.
            No waiting, no hassle — just a healthier smile.
          </p>
          <div className="hero-actions">
            <Link to="/dentists" className="btn-primary">
              Find a Dentist →
            </Link>
            <Link to="/track" className="btn-outline">
              Track Appointment
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat"><strong>50+</strong><span>Dentists</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>10k+</strong><span>Appointments</span></div>
            <div className="stat-divider"></div>
            <div className="stat"><strong>4.8★</strong><span>Avg Rating</span></div>
          </div>
        </div>
        <div className="hero-image-wrap">
          <img
            src="https://images.unsplash.com/photo-1606811841689-23dfddce3e95?w=600&q=80"
            alt="Modern dental clinic"
            className="hero-image"
          />
        </div>
      </section>

      {/* Specializations */}
      <section className="specializations-section">
        <div className="container">
          <div className="section-header">
            <h2>Browse by Specialization</h2>
            <p>Find the right expert for your dental need</p>
          </div>
          <div className="spec-grid">
            {specializations.map((s) => (
              <Link
                key={s.name}
                to={`/dentists?specialization=${s.name}`}
                className="spec-card"
              >
                <span className="spec-icon">{s.icon}</span>
                <h4>{s.name}</h4>
                <p>{s.desc}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features-section">
        <div className="container">
          <div className="section-header">
            <h2>Why Choose OroGlee?</h2>
            <p>Everything you need for seamless dental care</p>
          </div>
          <div className="features-grid">
            {features.map((f) => (
              <div key={f.title} className="feature-card card">
                <div className="feature-icon">{f.icon}</div>
                <h3>{f.title}</h3>
                <p>{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="container">
          <div className="cta-box">
            <h2>Ready to book your appointment?</h2>
            <p>Join thousands of patients who trust OroGlee for their dental care.</p>
            <Link to="/dentists" className="btn-primary">
              Get Started Now →
            </Link>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <div className="footer-brand">
            <span className="brand-icon">🦷</span>
            <span style={{ fontFamily: 'Fraunces, serif', fontWeight: 700, fontSize: '1.3rem' }}>
              <span style={{ color: 'var(--teal-dark)' }}>Oro</span>
              <span style={{ color: 'var(--teal)' }}>Glee</span>
            </span>
          </div>
          <p style={{ color: 'var(--mid-gray)', fontSize: '0.9rem', marginTop: 8 }}>
            © 2024 OroGlee — Making dental care accessible for everyone.
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
