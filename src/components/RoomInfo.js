import React from 'react';
import './RoomInfo.css';

export default function RoomInfo({ roomName, roomId, movieUrl, syncStatus = 'Connected' }) {
  return (
    <div className="room-info glass">
      <h3 className="room-info-title">🎬 Room Info</h3>

      <div className="room-info-rows">
        <div className="info-row">
          <span className="info-key">Room Name</span>
          <span className="info-val">{roomName}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Room ID</span>
          <span className="info-val info-code">{roomId}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Movie URL</span>
          <span className="info-val info-url">{movieUrl || '—'}</span>
        </div>
        <div className="info-row">
          <span className="info-key">Sync</span>
          <span className="info-val info-sync">
            <span className="sync-indicator" />
            {syncStatus}
          </span>
        </div>
      </div>
    </div>
  );
}
