import React from 'react';
import './App.css';

function App() {
  return (
    <div className="page">

      {/* ── NAVBAR ── */}
      <nav className="navbar">
        <div className="nav-brand">
          <svg width="30" height="30" viewBox="0 0 32 32" fill="none">
            <circle cx="16" cy="16" r="13" stroke="white" strokeWidth="1.8"/>
            <ellipse cx="16" cy="16" rx="5.5" ry="13" stroke="white" strokeWidth="1.8"/>
            <line x1="3" y1="16" x2="29" y2="16" stroke="white" strokeWidth="1.8"/>
            <line x1="5"  y1="10" x2="27" y2="10" stroke="white" strokeWidth="1.3"/>
            <line x1="5"  y1="22" x2="27" y2="22" stroke="white" strokeWidth="1.3"/>
          </svg>
          <span className="brand-name">RAN Software</span>
        </div>

        <div className="nav-pill">
          <a href="#home"     className="nav-link active">Home</a>
          <a href="#about"    className="nav-link">About</a>
          <a href="#platform" className="nav-link">Platform</a>
          <a href="#assets"   className="nav-link">Assets</a>
          <a href="#contact"  className="nav-link">Contact</a>
        </div>

        <button className="contact-btn">Contact Us</button>
      </nav>

      {/* ── HERO ── */}
      <section className="hero">
        <div className="hero-left">
          <h1 className="hero-title">
            RAN IT TECH<br />
            Transforming Ideas into Powerful<br />
            Digital Solutions
          </h1>
          <p className="hero-body">
            Started by a passionate full-stack developer, RAN IT Tech began as a
            small creative initiative focused on building modern websites and
            unique app logos.
          </p>
          <button className="cta-btn">Start Investing &nbsp;→</button>
        </div>

        <div className="hero-right">
          <div className="logo-card">
            <img src="/ran-logo.png" alt="RAN Game Engine" className="logo-img" />
          </div>
        </div>
      </section>

      {/* ── DIVIDER ── */}
      <hr className="divider" />

      {/* ── SERVICES ── */}
      <section className="services">
        <div className="svc">
          <span className="svc-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9b59b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="3"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M4.93 4.93a10 10 0 0 0 0 14.14"/>
            </svg>
          </span>
          <div>
            <h3 className="svc-title">Website UI Design</h3>
            <p className="svc-desc">Modern, responsive and high-performance website interfaces tailored for your brand.</p>
          </div>
        </div>

        <div className="svc">
          <span className="svc-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9b59b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="17 1 21 5 17 9"/><path d="M3 11V9a4 4 0 0 1 4-4h14"/>
              <polyline points="7 23 3 19 7 15"/><path d="M21 13v2a4 4 0 0 1-4 4H3"/>
            </svg>
          </span>
          <div>
            <h3 className="svc-title">App UI Design</h3>
            <p className="svc-desc">Clean and intuitive mobile app designs focused on user experience and engagement.</p>
          </div>
        </div>

        <div className="svc">
          <span className="svc-icon">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#9b59b6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
            </svg>
          </span>
          <div>
            <h3 className="svc-title">Logo &amp; Icon Customization</h3>
            <p className="svc-desc">Unique brand identities with professional logos and modern icon redesign solutions.</p>
          </div>
        </div>
      </section>

    </div>
  );
}

export default App;
