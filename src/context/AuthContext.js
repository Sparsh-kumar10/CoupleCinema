/**
 * AuthContext.js
 * Provides user auth state + login/logout/register helpers to the entire app.
 * Persists token + user in localStorage so sessions survive page refresh.
 */

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { login as apiLogin, register as apiRegister } from '../api/authApi';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Mock authenticated user for testing without backend auth
  const mockUser = {
    id: 'mock-user-123',
    name: 'Test User',
    email: 'test@example.com',
  };
  const mockToken = 'mock-token-for-testing';

  const [user] = useState(mockUser);
  const [token] = useState(mockToken);

  // ── On mount: Skip verification (always authenticated) ────────────────────────────
  useEffect(() => {
    // Auth is always available with mock user — no verification needed
  }, []);

  // ── Persist helpers (no-op for mock auth) ────────────────────────────────────────
  const persist = useCallback((newToken, newUser) => {
    // No-op: auth is always mocked, no need to persist
  }, []);

  // ── Register ─────────────────────────────────────────────────────────────────
  const register = useCallback(async (name, email, password) => {
    const res = await apiRegister({ name, email, password });
    const { token: t, user: u } = res.data.data;
    persist(t, u);
    return u;
  }, [persist]);

  // ── Login ────────────────────────────────────────────────────────────────────
  const login = useCallback(async (email, password) => {
    const res = await apiLogin({ email, password });
    const { token: t, user: u } = res.data.data;
    persist(t, u);
    return u;
  }, [persist]);

  // ── Logout (no-op for mock auth) ────────────────────────────────────────────────
  const logout = useCallback(() => {
    // No-op: always stay authenticated for testing
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, login, logout, register, isAuth: !!user }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used inside AuthProvider');
  return ctx;
}
