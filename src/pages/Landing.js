import React from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import './Landing.css';

const FEATURES = [
  { icon: '🎥', title: 'Watch Together', desc: 'Perfectly synchronized playback for both of you, no matter the distance.' },
  { icon: '💬', title: 'Live Chat', desc: 'React and chat in real-time while the movie plays.' },
  { icon: '🎤', title: 'Voice Chat', desc: 'Hear each other laugh, gasp, and comment live.' },
  { icon: '❤️', title: 'Couple Rooms', desc: 'Private rooms made just for two — your own cinema.' },
  { icon: '⚡', title: 'Real-Time Sync', desc: 'Play, pause, and seek together with zero lag.' },
];

export default function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing">
      <Navbar />

      {/* Hero */}
      <section className="hero">
        <div className="hero-bg">
          <div className="cinema-hall">
            <div className="cinema-ceiling" />
            <div className="cinema-screen-glow" />
            <div className="cinema-screen">
              <div className="screen-shimmer" />
              <span className="screen-text">🎬</span>
            </div>
            <div className="cinema-seats-bg">
              {[...Array(6)].map((_, i) => (
                <div key={i} className="bg-seat" style={{ animationDelay: `${i * 0.2}s` }}>🪑</div>
              ))}
            </div>
            <div className="cinema-lights">
              <div className="light light-left" />
              <div className="light light-right" />
            </div>
          </div>
          <div className="hero-overlay" />
        </div>

        <div className="hero-content fade-in">
          <div className="hero-badge">✨ Premium Watch Party Experience</div>
          <h1 className="hero-headline">
            Watch Movies Together,<br />
            <span className="headline-gradient">Anywhere.</span>
          </h1>
          <p className="hero-sub">
            Create private movie rooms, invite your partner, and enjoy<br />
            synchronized streaming together — no matter the distance.
          </p>
          <div className="hero-btns">
            <button className="hero-btn-primary" onClick={() => navigate('/create-room')}>
              🎬 Create Room
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/join')}>
              🔗 Join Room
            </button>
          </div>
          <div className="hero-stats">
            <div className="stat"><span className="stat-num">10K+</span><span className="stat-label">Couples</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">50K+</span><span className="stat-label">Movies Watched</span></div>
            <div className="stat-divider" />
            <div className="stat"><span className="stat-num">99.9%</span><span className="stat-label">Sync Accuracy</span></div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="features" id="features">
        <div className="features-inner">
          <div className="section-label">Why Couple Cinema?</div>
          <h2 className="section-title">Everything you need for the<br /><span className="headline-gradient">perfect movie night</span></h2>
          <div className="features-grid">
            {FEATURES.map((f, i) => (
              <div key={i} className="feature-card glass" style={{ animationDelay: `${i * 0.1}s` }}>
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
        <div className="cta-card glass">
          <h2>Ready for your movie night? 🍿</h2>
          <p>Create a room in seconds and invite your partner.</p>
          <div className="cta-btns">
            <button className="hero-btn-primary" onClick={() => navigate('/create-room')}>
              🎬 Create Room Now
            </button>
            <button className="hero-btn-secondary" onClick={() => navigate('/join')}>
              Join a Room
            </button>
          </div>
        </div>
      </section>

      <footer className="footer">
        <span>🎬 Couple Cinema</span>
        <span>Made with ❤️ for couples everywhere</span>
      </footer>
    </div>
  );
}
