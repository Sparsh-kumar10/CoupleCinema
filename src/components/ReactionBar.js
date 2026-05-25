import React, { useState, useCallback } from 'react';
import './ReactionBar.css';

const REACTIONS = ['❤️', '😂', '😮', '😭', '🔥', '👏'];

export default function ReactionBar() {
  const [floaters, setFloaters] = useState([]);

  const react = useCallback((emoji) => {
    const id = Date.now() + Math.random();
    const left = 30 + Math.random() * 40;
    setFloaters(prev => [...prev, { id, emoji, left }]);
    setTimeout(() => setFloaters(prev => prev.filter(f => f.id !== id)), 1200);
  }, []);

  return (
    <div className="reaction-bar">
      <div className="reaction-floaters">
        {floaters.map(f => (
          <span
            key={f.id}
            className="reaction-float"
            style={{ left: `${f.left}%` }}
          >
            {f.emoji}
          </span>
        ))}
      </div>
      <div className="reaction-buttons">
        {REACTIONS.map(emoji => (
          <button key={emoji} className="reaction-btn" onClick={() => react(emoji)}>
            {emoji}
          </button>
        ))}
      </div>
    </div>
  );
}
