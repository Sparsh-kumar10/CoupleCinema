import React, { useState, useRef, useEffect, useCallback } from 'react';
import { getChatHistory } from '../api/chatApi';
import './ChatBox.css';

export default function ChatBox({ roomCode, socket, currentUser }) {
  const [messages, setMessages] = useState([]);
  const [input, setInput]       = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef  = useRef(null);
  const typingTimer = useRef(null);

  // ── Load chat history on mount ─────────────────────────────────────────────
  useEffect(() => {
    if (!roomCode) return;
    getChatHistory(roomCode)
      .then(res => setMessages(res.data.data.messages.map(m => ({
        id: m.id,
        sender: m.sender.id === currentUser?.id ? 'you' : 'partner',
        senderName: m.sender.name,
        text: m.message,
        time: new Date(m.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }))))
      .catch(() => {}); // silently fail — socket will still work
  }, [roomCode, currentUser]);

  // ── Socket: receive messages + typing indicators ───────────────────────────
  useEffect(() => {
    if (!socket) return;

    const onMessage = (msg) => {
      setMessages(prev => [...prev, {
        id: msg.id,
        sender: msg.sender.id === currentUser?.id ? 'you' : 'partner',
        senderName: msg.sender.name,
        text: msg.message,
        time: new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }]);
    };

    const onTypingStart = () => setIsTyping(true);
    const onTypingStop  = () => setIsTyping(false);

    socket.on('receive-message', onMessage);
    socket.on('typing-start',    onTypingStart);
    socket.on('typing-stop',     onTypingStop);

    return () => {
      socket.off('receive-message', onMessage);
      socket.off('typing-start',    onTypingStart);
      socket.off('typing-stop',     onTypingStop);
    };
  }, [socket, currentUser]);

  // ── Auto-scroll ────────────────────────────────────────────────────────────
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  // ── Send message via socket ────────────────────────────────────────────────
  const send = useCallback(() => {
    const text = input.trim();
    if (!text || !socket) return;
    socket.emit('send-message', { roomCode, message: text });
    socket.emit('typing-stop', { roomCode });
    setInput('');
    clearTimeout(typingTimer.current);
  }, [input, socket, roomCode]);

  // ── Typing indicator ───────────────────────────────────────────────────────
  const handleInputChange = (e) => {
    setInput(e.target.value);
    if (!socket) return;
    socket.emit('typing-start', { roomCode });
    clearTimeout(typingTimer.current);
    typingTimer.current = setTimeout(() => {
      socket.emit('typing-stop', { roomCode });
    }, 1500);
  };

  const handleKey = (e) => { if (e.key === 'Enter') send(); };

  return (
    <div className="chatbox">
      <div className="chat-header">
        <span className="chat-title">💬 Live Chat</span>
        <span className="chat-online">
          <span className="dot-green" /> Partner Online
        </span>
      </div>

      <div className="chat-messages">
        {messages.map(msg => (
          <div key={msg.id} className={`chat-msg ${msg.sender === 'you' ? 'msg-you' : 'msg-partner'}`}>
            {msg.sender === 'partner' && <div className="msg-avatar">💜</div>}
            <div className="msg-bubble">
              <p>{msg.text}</p>
              <span className="msg-time">{msg.time}</span>
            </div>
          </div>
        ))}
        {isTyping && (
          <div className="chat-msg msg-partner">
            <div className="msg-avatar">💜</div>
            <div className="msg-bubble typing-bubble">
              <span className="typing-dot" /><span className="typing-dot" /><span className="typing-dot" />
            </div>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <div className="chat-input-row">
        <input
          className="chat-input"
          value={input}
          onChange={handleInputChange}
          onKeyDown={handleKey}
          placeholder="Type a message..."
        />
        <button className="chat-send" onClick={send}>➤</button>
      </div>
    </div>
  );
}
