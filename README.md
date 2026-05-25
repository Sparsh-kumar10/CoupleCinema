# 🎬 Couple Cinema — Frontend

A premium cinematic watch-party platform built with React.js.

## Tech Stack

- React.js (JavaScript)
- React Router DOM v7
- Socket.IO Client
- Axios
- Pure CSS (Glassmorphism + Dark Mode)

## Project Structure

```
src/
 ├── api/              # Axios API layer (auth, rooms, chat)
 ├── components/       # Reusable UI components
 ├── context/          # AuthContext + SocketContext
 ├── pages/            # Route-level page components
 │   └── auth/         # Login + Register pages
 ├── styles/           # Global CSS variables + animations
 ├── App.js            # Router + providers
 └── index.js          # Entry point
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment

Edit `.env` with your backend URL:

```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_SOCKET_URL=http://localhost:5000
```

### 3. Start development server

```bash
npm start
```

App runs at → http://localhost:3000

## Pages

| Route | Page | Auth Required |
|---|---|---|
| `/` | Landing | No |
| `/login` | Login | No |
| `/register` | Register | No |
| `/create-room` | Create Room | Yes |
| `/room/:roomId` | Room Lobby | Yes |
| `/watch/:roomId` | Watch Room | Yes |
| `/join` | Join Room | Yes |

## Backend

This frontend connects to the Couple Cinema backend.
Make sure the backend is running on `http://localhost:5000` before starting.
