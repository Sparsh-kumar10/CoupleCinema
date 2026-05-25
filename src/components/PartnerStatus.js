import React from 'react';
import './PartnerStatus.css';

export default function PartnerStatus({ connected = false }) {
  return (
    <div className={`partner-status ${connected ? 'connected' : 'waiting'}`}>
      <div className="partner-avatar">
        {connected ? '💜' : '⭕'}
      </div>
      <div className="partner-info">
        <span className="partner-label">Partner</span>
        <span className={`partner-state ${connected ? 'state-connected' : 'state-waiting'}`}>
          {connected ? (
            <><span className="dot-pulse" /> Watching Together</>
          ) : (
            <><span className="dot-waiting" /> Waiting to join...</>
          )}
        </span>
      </div>
    </div>
  );
}
