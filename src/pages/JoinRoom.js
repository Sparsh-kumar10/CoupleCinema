import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import { joinRoom } from '../api/roomApi';
import './JoinRoom.css';

export default function JoinRoom() {
  const navigate = useNavigate();
  const [code, setCode]       = useState('');
  const [error, setError]     = useState('');
  const [loading, setLoading] = useState(false);

  const handleJoin = async (e) => {
    e.preventDefault();
    const trimmed = code.trim().toUpperCase();
    if (!trimmed) { setError('Please enter a room code'); return; }
    if (trimmed.length < 5) { setError('Room code must be at least 5 characters'); return; }

    setLoading(true);
    setError('');
    try {
      await joinRoom({ roomCode: trimmed });
      navigate(`/watch/${trimmed}`);
    } catch (err) {
      setError(err.response?.data?.message || 'Room not found. Check the code and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="join-page">
      <Navbar />
      <div className="join-center">
        <div className="join-card glass fade-in">
          <div className="join-header">
            <div className="join-icon">🔗</div>
            <h1>Join Watch Room</h1>
            <p>Enter the room code shared by your partner</p>
          </div>

          <form onSubmit={handleJoin} className="join-form">
            <Input
              label="Room Code"
              icon="🎬"
              type="text"
              placeholder="Enter room code (e.g. ABC1234)"
              value={code}
              onChange={e => { setCode(e.target.value.toUpperCase()); setError(''); }}
              error={error}
            />
            <Button type="submit" fullWidth size="lg" disabled={loading}>
              {loading ? <><span className="spinner" /> Joining...</> : '🚀 Join Room'}
            </Button>
          </form>

          <div className="join-divider"><span>or</span></div>
          <div className="join-create">
            <p>Don't have a room yet?</p>
            <a href="/create-room" className="link-purple">Create a Room →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
