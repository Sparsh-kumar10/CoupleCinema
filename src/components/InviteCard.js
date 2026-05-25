import React, { useState } from 'react';
import './InviteCard.css';
import Toast from './Toast';

export default function InviteCard({ roomId, inviteLink }) {
  const [toast, setToast] = useState(null);

  const copy = () => {
    navigator.clipboard.writeText(inviteLink).then(() => {
      setToast('Link copied to clipboard! 🎉');
      setTimeout(() => setToast(null), 3000);
    });
  };

  const share = () => {
    if (navigator.share) {
      navigator.share({ title: 'Join my Couple Cinema room!', url: inviteLink });
    } else {
      copy();
    }
  };

  return (
    <>
      {toast && <Toast message={toast} />}
      <div className="invite-card glass">
        <div className="invite-header">
          <span className="invite-icon">💌</span>
          <div>
            <h3>Invite Your Partner</h3>
            <p>Share this link to watch together</p>
          </div>
        </div>

        <div className="invite-code-row">
          <span className="invite-code-label">Room Code</span>
          <span className="invite-code">{roomId}</span>
        </div>

        <div className="invite-link-box">
          <span className="invite-link-text">{inviteLink}</span>
          <button className="copy-btn" onClick={copy}>Copy</button>
        </div>

        <div className="invite-actions">
          <button className="invite-btn-primary" onClick={copy}>
            📋 Copy Invite Link
          </button>
          <button className="invite-btn-secondary" onClick={share}>
            📤 Send Invite
          </button>
        </div>
      </div>
    </>
  );
}
