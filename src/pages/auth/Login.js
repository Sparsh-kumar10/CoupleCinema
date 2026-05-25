import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input';
import Button from '../../components/Button';
import './Auth.css';

export default function Login() {
  const { login } = useAuth();
  const navigate  = useNavigate();
  const [form, setForm]     = useState({ email: '', password: '' });
  const [error, setError]   = useState('');
  const [loading, setLoading] = useState(false);

  const set = (k, v) => setForm(f => ({ ...f, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    if (!form.email || !form.password) { setError('All fields are required.'); return; }
    setLoading(true);
    try {
      await login(form.email, form.password);
      navigate('/');
    } catch (err) {
      setError(err.response?.data?.message || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-page">
      <div className="auth-bg-glow" />
      <div className="auth-card glass fade-in">
        <div className="auth-logo">🎬</div>
        <h1 className="auth-title">Welcome Back</h1>
        <p className="auth-sub">Sign in to your Couple Cinema account</p>

        {error && <div className="auth-error">{error}</div>}

        <form onSubmit={handleSubmit} className="auth-form">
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
            placeholder="Your password"
            value={form.password}
            onChange={e => set('password', e.target.value)}
          />
          <Button type="submit" fullWidth size="lg" disabled={loading}>
            {loading ? <><span className="spinner" /> Signing in...</> : '🚀 Sign In'}
          </Button>
        </form>

        <p className="auth-switch">
          Don't have an account? <Link to="/register" className="link-purple">Create one →</Link>
        </p>
      </div>
    </div>
  );
}
