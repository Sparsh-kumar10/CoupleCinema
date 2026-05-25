import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import InviteCard from '../components/InviteCard';
import PartnerStatus from '../components/PartnerStatus';
import Button from '../components/Button';
import { getRoom } from '../api/roomApi';
import { useSocket } from '../context/SocketContext';
import './RoomLobby.css';

export default function RoomLobby() {
  const { roomId }   = useParams();   // roomId === roomCode from backend
  const navigate     = useNavigate();
  const { socket }   = useSocket();

  const [room, setRoom]               = useState(null);
  const [loading, setLoading]         = useState(true);
  const [error, setError]             = useState('');
  const [partnerJoined, setPartnerJoined] = useState(false);
  const [memberCount, setMemberCount] = useState(1);

  // ── Fetch room from API ────────────────────────────────────────────────────
  useEffect(() => {
    getRoom(roomId)
      .then(res => {
        setRoom(res.data.data.room);
        setMemberCount(res.data.data.room.members?.length || 1);
        setPartnerJoined((res.data.data.room.members?.length || 1) >= 2);
      })
      .catch(err => setError(err.response?.data?.message || 'Room not found.'))
      .finally(() => setLoading(false));
  }, [roomId]);

  // ── Join socket room + listen for partner events ───────────────────────────
  useEffect(() => {
    if (!socket || !roomId) return;

    socket.emit('join-room', { roomCode: roomId });

    const onPartnerJoined = ({ memberCount: mc }) => {
      setMemberCount(mc);
      setPartnerJoined(mc >= 2);
    };
    const onPartnerLeft = ({ memberCount: mc }) => {
      setMemberCount(mc);
      setPartnerJoined(mc >= 2);
    };

    socket.on('partner-joined', onPartnerJoined);
    socket.on('partner-left',   onPartnerLeft);

    return () => {
      socket.off('partner-joined', onPartnerJoined);
      socket.off('partner-left',   onPartnerLeft);
    };
  }, [socket, roomId]);

  const inviteLink = `${window.location.origin}/join`;

  const formatTime = (iso) => {
    try { return new Date(iso).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); }
    catch { return '—'; }
  };

  if (loading) return (
    <div className="lobby-page">
      <Navbar />
      <div className="lobby-loading">
        <div className="lobby-spinner" />
        <p>Loading room...</p>
      </div>
    </div>
  );

  if (error) return (
    <div className="lobby-page">
      <Navbar />
      <div className="lobby-loading">
        <p className="lobby-error">⚠️ {error}</p>
        <Button onClick={() => navigate('/')}>← Go Home</Button>
      </div>
    </div>
  );

  return (
    <div className="lobby-page">
      <Navbar />
      <div className="lobby-inner">
        <div className="lobby-header fade-in">
          <div className="lobby-badge">🎬 Room Ready</div>
          <h1>{room?.roomName}</h1>
          <p>Share the invite link with your partner to start watching</p>
        </div>

        <div className="lobby-grid fade-in">
          <div className="lobby-left">
            <InviteCard roomId={roomId} inviteLink={inviteLink} />

            <div className="partner-section glass">
              <h3>Partner Status</h3>
              <PartnerStatus connected={partnerJoined} />
              {!partnerJoined && (
                <div className="waiting-anim">
                  <div className="waiting-dots"><span /><span /><span /></div>
                  <p>Waiting for your partner to join... ({memberCount}/2)</p>
                </div>
              )}
              {partnerJoined && (
                <p className="partner-ready-msg">🎉 Partner is here! Ready to watch.</p>
              )}
            </div>
          </div>

          <div className="lobby-right">
            <div className="movie-info-card glass">
              <h3>🎥 Movie Information</h3>
              <div className="movie-info-rows">
                <div className="mi-row">
                  <span className="mi-key">Streaming URL</span>
                  <span className="mi-val mi-url">{room?.streamUrl}</span>
                </div>
                <div className="mi-row">
                  <span className="mi-key">Room Type</span>
                  <span className="mi-val">{room?.isPrivate ? '🔒 Private' : '🌐 Public'}</span>
                </div>
                <div className="mi-row">
                  <span className="mi-key">Status</span>
                  <span className="mi-val">{room?.status}</span>
                </div>
                <div className="mi-row">
                  <span className="mi-key">Created At</span>
                  <span className="mi-val">{formatTime(room?.createdAt)}</span>
                </div>
                <div className="mi-row">
                  <span className="mi-key">Room Code</span>
                  <span className="mi-val mi-code">{roomId}</span>
                </div>
              </div>
            </div>

            <div className="lobby-actions">
              <Button variant="primary" fullWidth size="lg" onClick={() => navigate(`/watch/${roomId}`)}>
                🎬 Start Watching
              </Button>
              <Button variant="secondary" fullWidth onClick={() => navigate('/')}>
                ← Back to Home
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
