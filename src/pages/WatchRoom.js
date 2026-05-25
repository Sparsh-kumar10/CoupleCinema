import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import VideoPlayer from '../components/VideoPlayer';
import ChatBox from '../components/ChatBox';
import RoomInfo from '../components/RoomInfo';
import ReactionBar from '../components/ReactionBar';
import CinemaSeats from '../components/CinemaSeats';
import PartnerStatus from '../components/PartnerStatus';
import { getRoom } from '../api/roomApi';
import { useSocket } from '../context/SocketContext';
import { useAuth } from '../context/AuthContext';
import './WatchRoom.css';

export default function WatchRoom() {
  const { roomId }            = useParams();
  const navigate              = useNavigate();
  const { socket, connected } = useSocket();
  const { user }              = useAuth();

  const [room, setRoom]                   = useState(null);
  const [partnerOnline, setPartnerOnline] = useState(false);
  const [sidebarOpen, setSidebarOpen]     = useState(false);
  const [syncState, setSyncState]         = useState({ currentTime: 0, videoStatus: 'PAUSED' });

  // ── Fetch room details ─────────────────────────────────────────────────────
  useEffect(() => {
    getRoom(roomId)
      .then(res => {
        const r = res.data.data.room;
        setRoom(r);
        setPartnerOnline((r.members?.length || 1) >= 2);
      })
      .catch(() => navigate('/'));
  }, [roomId, navigate]);

  // ── Socket: join room + listen to sync/presence events ────────────────────
  useEffect(() => {
    if (!socket || !roomId) return;

    socket.emit('join-room', { roomCode: roomId });

    const onPartnerJoined = ({ memberCount: mc }) => setPartnerOnline(mc >= 2);
    const onPartnerLeft   = ({ memberCount: mc }) => setPartnerOnline(mc >= 2);
    const onSyncState     = (state) => setSyncState(state);

    socket.on('partner-joined', onPartnerJoined);
    socket.on('partner-left',   onPartnerLeft);
    socket.on('sync-state',     onSyncState);

    return () => {
      socket.off('partner-joined', onPartnerJoined);
      socket.off('partner-left',   onPartnerLeft);
      socket.off('sync-state',     onSyncState);
      socket.emit('leave-room', { roomCode: roomId });
    };
  }, [socket, roomId]);

  const handleExit = () => {
    if (socket) socket.emit('leave-room', { roomCode: roomId });
    navigate('/');
  };

  return (
    <div className="watch-page">
      {/* Top Nav */}
      <header className="watch-nav">
        <div className="watch-nav-left">
          <span className="watch-logo">🎬 <span>Couple Cinema</span></span>
          <div className="watch-room-badge">{roomId}</div>
          <div
            className={`watch-conn-dot ${connected ? 'conn-green' : 'conn-red'}`}
            title={connected ? 'Connected' : 'Disconnected'}
          />
        </div>
        <div className="watch-nav-right">
          <PartnerStatus connected={partnerOnline} />
          <button className="exit-btn" onClick={handleExit}>✕ Exit Room</button>
          <button className="sidebar-toggle" onClick={() => setSidebarOpen(o => !o)}>💬</button>
        </div>
      </header>

      <div className="watch-body">
        {/* Left Sidebar */}
        <aside className="watch-sidebar-left">
          <RoomInfo
            roomName={room?.roomName || '...'}
            roomId={roomId}
            movieUrl={room?.streamUrl}
            syncStatus={connected ? 'Connected' : 'Reconnecting...'}
          />
        </aside>

        {/* Main */}
        <main className="watch-main">
          <VideoPlayer
            url={room?.streamUrl}
            roomCode={roomId}
            socket={socket}
            syncState={syncState}
            isHost={room?.hostId === user?.id}
          />
          <ReactionBar />
          <CinemaSeats />
        </main>

        {/* Right Sidebar */}
        <aside className={`watch-sidebar-right ${sidebarOpen ? 'sidebar-open' : ''}`}>
          <ChatBox roomCode={roomId} socket={socket} currentUser={user} />
        </aside>
      </div>
    </div>
  );
}
