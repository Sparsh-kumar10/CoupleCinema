import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './styles/global.css';

import { AuthProvider } from './context/AuthContext';
import { SocketProvider } from './context/SocketContext';
import AuthGuard from './components/AuthGuard';

import Landing    from './pages/Landing';
import Login      from './pages/auth/Login';
import Register   from './pages/auth/Register';
import CreateRoom from './pages/CreateRoom';
import RoomLobby  from './pages/RoomLobby';
import WatchRoom  from './pages/WatchRoom';
import JoinRoom   from './pages/JoinRoom';

export default function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <BrowserRouter basename={process.env.PUBLIC_URL}>
          <Routes>
            {/* Public routes */}
            <Route path="/"         element={<Landing />} />
            <Route path="/login"    element={<Login />} />
            <Route path="/register" element={<Register />} />

            {/* Protected routes */}
            <Route path="/create-room" element={<AuthGuard><CreateRoom /></AuthGuard>} />
            <Route path="/room/:roomId" element={<AuthGuard><RoomLobby /></AuthGuard>} />
            <Route path="/watch/:roomId" element={<AuthGuard><WatchRoom /></AuthGuard>} />
            <Route path="/join" element={<AuthGuard><JoinRoom /></AuthGuard>} />

            {/* Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </SocketProvider>
    </AuthProvider>
  );
}
