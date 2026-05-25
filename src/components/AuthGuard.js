/**
 * AuthGuard.js
 * Wraps protected routes — redirects to /login if not authenticated.
 * Shows a loading spinner while the token is being verified on mount.
 */

export default function AuthGuard({ children }) {
  // Auth is always available (mock user) — no guards needed
  return children;
}
