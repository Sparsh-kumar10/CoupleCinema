import React from 'react';
import './CinemaSeats.css';

export default function CinemaSeats() {
  return (
    <div className="cinema-seats-wrap">
      <div className="cinema-screen-mini">
        <span>🎬 Now Playing</span>
      </div>
      <div className="seats-row">
        <div className="seat-card you-seat">
          <div className="seat-icon">🪑</div>
          <div className="seat-avatar">😊</div>
          <div className="seat-label">❤️ You</div>
        </div>
        <div className="seats-divider">
          <div className="heart-pulse">💕</div>
        </div>
        <div className="seat-card partner-seat">
          <div className="seat-icon">🪑</div>
          <div className="seat-avatar">😍</div>
          <div className="seat-label">❤️ Partner</div>
        </div>
      </div>
      <div className="cinema-floor" />
    </div>
  );
}
