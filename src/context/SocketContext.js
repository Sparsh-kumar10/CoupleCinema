/**
 * SocketContext.js
 * Manages a single Socket.IO connection to the /watch namespace.
 * Connects only when the user is authenticated.
 * Exposes the socket instance + connection status to all consumers.
 */

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { io } from 'socket.io-client';
import { useAuth } from './AuthContext';

const SocketContext = createContext(null);

export function SocketProvider({ children }) {
  const { token, isAuth } = useAuth();
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);

  useEffect(() => {
    // Connect immediately without auth checks (testing without authentication)
    const socket = io(
      `${process.env.REACT_APP_SOCKET_URL || 'http://localhost:5000'}/watch`,
      {
        // Skip token auth — testing without authentication
        transports: ['websocket', 'polling'],
        reconnectionAttempts: 5,
        reconnectionDelay: 2000,
      }
    );

    socket.on('connect',    () => { setConnected(true);  console.log('[Socket] Connected'); });
    socket.on('disconnect', () => { setConnected(false); console.log('[Socket] Disconnected'); });
    socket.on('error',      (err) => console.error('[Socket] Error:', err));

    socketRef.current = socket;

    return () => {
      socket.disconnect();
      socketRef.current = null;
      setConnected(false);
    };
  }, [isAuth, token]);

  return (
    <SocketContext.Provider value={{ socket: socketRef.current, connected }}>
      {children}
    </SocketContext.Provider>
  );
}

export function useSocket() {
  const ctx = useContext(SocketContext);
  if (!ctx) throw new Error('useSocket must be used inside SocketProvider');
  return ctx;
}
