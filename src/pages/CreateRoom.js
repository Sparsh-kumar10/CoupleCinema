import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Input from '../components/Input';
import Button from '../components/Button';
import { createRoom } from '../api/roomApi';
import './CreateRoom.css';

export default function CreateRoom() {
  const navigate = useNavigate();
  const [form, setForm]     = useState({ url: '', name: 'Movie Night ❤️', isPrivate: true });
  const [errors, setErrors] = useState({});
  const [apiError, setApiError] = useState('');
  const [loading, setLoading]   = useState(false);

  const set = (key, val) => setForm(f => ({ ...f, [key]: val }));

  const validate = () => {
    const e = {};
    if (!form.url.trim()) e.url = 'Streaming URL is required';
    else { try { new URL(form.url); } catch { e.url = 'Please enter a valid URL'; } }
    if (!form.name.trim()) e.name = 'Room name is required';
    return e;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setApiError('');
    const errs = validate();
    if (Object.keys(errs).length) { setErrors(errs); return; }

    setLoading(true);
    try {
      const res = await createRoom({
        roomName: form.name,
        streamUrl: form.url,
        isPrivate: form.isPrivate,
      });
      const { roomCode } = res.data.data.room;
      navigate(`/room/${roomCode}`);
    } catch (err) {
      setApiError(err.response?.data?.message || 'Failed to create room. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-room-page">
      <Navbar />
      <div className="create-room-center">
        <div className="create-room-card glass fade-in">
          <div className="create-room-header">
            <div className="create-room-icon">🎬</div>
            <h1>Create Watch Room</h1>
            <p>Set up your private cinema for two</p>
          </div>

          {apiError && <div className="api-error">{apiError}</div>}

          <form onSubmit={handleSubmit} className="create-room-form">
            <Input
              label="Streaming URL"
              icon="🔗"
              type="url"
              placeholder="Paste movie streaming URL"
              value={form.url}
              onChange={e => { set('url', e.target.value); setErrors(er => ({ ...er, url: '' })); }}
              error={errors.url}
            />
            <Input
              label="Room Name"
              icon="🏠"
              type="text"
              placeholder="Movie Night ❤️"
              value={form.name}
              onChange={e => { set('name', e.target.value); setErrors(er => ({ ...er, name: '' })); }}
              error={errors.name}
            />

            <div className="privacy-toggle">
              <div className="privacy-info">
                <span className="privacy-icon">🔒</span>
                <div>
                  <span className="privacy-label">Private Room</span>
                  <span className="privacy-desc">Only people with the invite link can join</span>
                </div>
              </div>
              <button
                type="button"
                className={`toggle ${form.isPrivate ? 'toggle-on' : ''}`}
                onClick={() => set('isPrivate', !form.isPrivate)}
              >
                <span className="toggle-thumb" />
              </button>
            </div>

            <Button type="submit" fullWidth size="lg" disabled={loading}>
              {loading ? <><span className="spinner" /> Creating Room...</> : '🚀 Create Room'}
            </Button>
          </form>

          <div className="create-room-footer">
            <span>Already have a room?</span>
            <a href="/join" className="link-purple">Join a Room →</a>
          </div>
        </div>
      </div>
    </div>
  );
}
