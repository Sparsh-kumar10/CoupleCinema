import React from 'react';
import './Input.css';

export default function Input({ label, error, icon, ...props }) {
  return (
    <div className="input-group">
      {label && <label className="input-label">{label}</label>}
      <div className={`input-wrapper ${error ? 'input-error' : ''}`}>
        {icon && <span className="input-icon">{icon}</span>}
        <input className={`input-field ${icon ? 'has-icon' : ''}`} {...props} />
      </div>
      {error && <span className="input-err-msg">{error}</span>}
    </div>
  );
}
