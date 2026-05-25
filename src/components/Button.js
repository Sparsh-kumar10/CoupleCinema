import React from 'react';
import './Button.css';

export default function Button({ children, variant = 'primary', onClick, type = 'button', disabled, fullWidth, size = 'md' }) {
  return (
    <button
      type={type}
      className={`btn btn-${variant} btn-${size} ${fullWidth ? 'btn-full' : ''}`}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
}
