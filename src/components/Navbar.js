import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import './Navbar.css';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { user } = useAuth();

  const handleLogout = () => {
    // Logout is no-op (always authenticated) — stays on current page
  };

  return (
    <nav className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
          <span className="logo-icon">🎬</span>
          <span className="logo-text">Couple Cinema</span>
        </Link>

        <div className={`navbar-links ${menuOpen ? 'open' : ''}`}>
          <Link to="/" onClick={() => setMenuOpen(false)}>Home</Link>
          <a href="#features" onClick={() => setMenuOpen(false)}>Features</a>
          <Link to="/create-room" onClick={() => setMenuOpen(false)}>Create Room</Link>
          <Link to="/join" onClick={() => setMenuOpen(false)}>Join Room</Link>
        </div>

        <div className="navbar-actions">
          <div className="navbar-user">
            <div className="user-avatar">{user?.name?.[0]?.toUpperCase() || '?'}</div>
            <span className="user-name">{user?.name}</span>
            <button className="btn-logout" onClick={handleLogout}>Sign Out</button>
          </div>
          <button
            className={`hamburger ${menuOpen ? 'active' : ''}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            <span /><span /><span />
          </button>
        </div>
      </div>
    </nav>
  );
}
