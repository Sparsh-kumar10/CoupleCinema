import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import './Auth.css';

export default function Register() {
  const { register } = useAuth();
  const navigate     = useNavigate();
  const [form, setForm]     = useState({ name: '', email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.name || !form.email || !form.password) { setError('All fields are required.'); return; }
    if (form.password.length < 6) { setError('Password must be at least 6 characters.'); return; }
    setLoading(true);
    try {
      await register(form.name, form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-glow" />
      <div className="auth-card glass fade-in">
        <div className="auth-logo">🎬</div>
        <h1 className="auth-title">Create Account</h1>
        <p className="auth-sub">Join Couple Cinema and start watching together</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
          <Input
            label="Full Name"
            icon="👤"
            type="text"
            placeholder="John Doe"
            value={form.name}
            onChange={e => set('name', e.target.value)}
          />
          <Input
            label="Email"
            icon="📧"
            type="email"
            placeholder="john@gmail.com"
            value={form.email}
            onChange={e => set('email', e.target.value)}
          />
          <Input
            label="Password"
            icon="🔒"
            type="password"
            placeholder="Min. 6 characters"
            value={form.password}
            onChange={e => set('password', e.target.value)}
          />
          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? <><span className="spinner" /> Creating account...</> : '✨ Create Account'}
          </Button>
        </form>

        <p className="auth-switch">
          Already have an account? <Link to="/login" className="link-purple">Sign in →</Link>
        </p>
      </div>
    </div>
  );
}
