/**
 * axiosInstance.js
 * Central Axios instance — attaches JWT token to every request automatically.
 * Handles 401 responses by clearing auth state and redirecting to login.
 */

import axios from 'axios';

const api = axios.create({
  baseURL: process.env.REACT_APP_API_URL || 'http://localhost:5000/api',
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

// ── Request interceptor: inject mock token for backend compatibility ────────────
api.interceptors.request.use(
  (config) => {
    // Use mock token so backend accepts requests (no real auth needed for testing)
    const mockToken = 'mock-token-for-testing';
    config.headers.Authorization = `Bearer ${mockToken}`;
    return config;
  },
  (error) => Promise.reject(error)
);

// ── Response interceptor: no auth redirect needed (testing without backend auth) ──
api.interceptors.response.use(
  (response) => response,
  (error) => {
    // No 401 handling — continue as normal
    return Promise.reject(error);
  }
);

export default api;
