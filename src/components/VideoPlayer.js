import React, { useState, useRef, useEffect, useCallback } from 'react';
import './VideoPlayer.css';

const TOTAL_SECS = 7200; // 2 hours mock duration

export default function VideoPlayer({ url, roomCode, socket, syncState, isHost }) {
  const [playing, setPlaying]   = useState(false);
  const [volume, setVolume]     = useState(80);
  const [progress, setProgress] = useState(0);
  const [muted, setMuted]       = useState(false);
  const intervalRef = useRef(null);
  const isSeeking   = useRef(false);

  const startTick = useCallback(() => {
    clearInterval(intervalRef.current);
    intervalRef.current = setInterval(() => {
      setProgress(p => {
        if (p >= 100) { clearInterval(intervalRef.current); return 100; }
        return p + (100 / TOTAL_SECS) * 0.3;
      });
    }, 300);
  }, []);

  const stopTick = useCallback(() => {
    clearInterval(intervalRef.current);
  }, []);

  const applySeek = useCallback((currentTime) => {
    isSeeking.current = true;
    setProgress((currentTime / TOTAL_SECS) * 100);
    setTimeout(() => { isSeeking.current = false; }, 200);
  }, []);

  // ── Apply incoming sync state from partner/host ────────────────────────────
  useEffect(() => {
    if (!syncState) return;
    const pct = (syncState.currentTime / TOTAL_SECS) * 100;
    isSeeking.current = true;
    setProgress(pct);
    if (syncState.videoStatus === 'PLAYING') { startTick(); setPlaying(true); }
    if (syncState.videoStatus === 'PAUSED')  { stopTick();  setPlaying(false); }
    setTimeout(() => { isSeeking.current = false; }, 200);
  }, [syncState, startTick, stopTick]);

  // ── Socket: listen for play/pause/seek from partner ───────────────────────
  useEffect(() => {
    if (!socket) return;

    const onPlay     = ({ currentTime }) => { applySeek(currentTime); startTick(); setPlaying(true); };
    const onPause    = ({ currentTime }) => { applySeek(currentTime); stopTick();  setPlaying(false); };
    const onSeek     = ({ currentTime }) => { applySeek(currentTime); };
    const onSyncTime = ({ currentTime }) => { if (!isSeeking.current) applySeek(currentTime); };

    socket.on('play-video',  onPlay);
    socket.on('pause-video', onPause);
    socket.on('seek-video',  onSeek);
    socket.on('sync-time',   onSyncTime);

    return () => {
      socket.off('play-video',  onPlay);
      socket.off('pause-video', onPause);
      socket.off('seek-video',  onSeek);
      socket.off('sync-time',   onSyncTime);
    };
  }, [socket, applySeek, startTick, stopTick]);

  // ── Periodic sync heartbeat (host only, every 5s) ─────────────────────────
  useEffect(() => {
    if (!socket || !isHost || !playing) return;
    const id = setInterval(() => {
      const currentTime = Math.floor((progress / 100) * TOTAL_SECS);
      socket.emit('sync-time', { roomCode, currentTime });
    }, 5000);
    return () => clearInterval(id);
  }, [socket, isHost, playing, progress, roomCode]);

  // ── Play / Pause ───────────────────────────────────────────────────────────
  const togglePlay = () => {
    const currentTime = Math.floor((progress / 100) * TOTAL_SECS);
    if (!playing) {
      startTick();
      setPlaying(true);
      if (socket) socket.emit('play-video', { roomCode, currentTime });
    } else {
      stopTick();
      setPlaying(false);
      if (socket) socket.emit('pause-video', { roomCode, currentTime });
    }
  };

  // ── Seek ───────────────────────────────────────────────────────────────────
  const handleSeek = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const pct  = ((e.clientX - rect.left) / rect.width) * 100;
    const currentTime = Math.floor((pct / 100) * TOTAL_SECS);
    setProgress(pct);
    if (socket) socket.emit('seek-video', { roomCode, currentTime });
  };

  const formatTime = (pct) => {
    const secs = Math.floor((pct / 100) * TOTAL_SECS);
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  return (
    <div className="video-player">
      <div className="video-screen">
        <div className="video-bg-art">
          <div className="film-grain" />
          <div className="screen-glow" />
          <div className="play-center" onClick={togglePlay}>
            {playing ? <div className="big-pause">⏸</div> : <div className="big-play">▶</div>}
          </div>
          <div className="url-badge">
            <span>🎬</span>
            <span className="url-text">{url || 'No URL provided'}</span>
          </div>
          {playing && (
            <div className="sync-badge">
              <span className="sync-dot" />
              {isHost ? 'Host · Synced' : 'Synced'}
            </div>
          )}
          {!isHost && <div className="guest-badge">👁 Guest Mode</div>}
        </div>
      </div>

      <div className="player-controls">
        <div className="progress-bar" onClick={handleSeek}>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${progress}%` }} />
            <div className="progress-thumb" style={{ left: `${progress}%` }} />
          </div>
        </div>

        <div className="controls-row">
          <div className="controls-left">
            <button className="ctrl-btn" onClick={togglePlay}>{playing ? '⏸' : '▶'}</button>
            <button className="ctrl-btn" onClick={() => {
              const t = Math.max(0, Math.floor((progress / 100) * TOTAL_SECS) - 10);
              setProgress((t / TOTAL_SECS) * 100);
              if (socket) socket.emit('seek-video', { roomCode, currentTime: t });
            }}>⏮</button>
            <button className="ctrl-btn" onClick={() => {
              const t = Math.min(TOTAL_SECS, Math.floor((progress / 100) * TOTAL_SECS) + 10);
              setProgress((t / TOTAL_SECS) * 100);
              if (socket) socket.emit('seek-video', { roomCode, currentTime: t });
            }}>⏭</button>
            <button className="ctrl-btn" onClick={() => setMuted(m => !m)}>
              {muted ? '🔇' : volume > 50 ? '🔊' : '🔉'}
            </button>
            <input
              type="range" className="volume-slider" min="0" max="100"
              value={muted ? 0 : volume}
              onChange={e => { setVolume(+e.target.value); setMuted(false); }}
            />
            <span className="time-display">{formatTime(progress)} / 2:00:00</span>
          </div>
          <div className="controls-right">
            <button className="ctrl-btn">⚙️</button>
            <button className="ctrl-btn">⛶</button>
          </div>
        </div>
      </div>
    </div>
  );
}
