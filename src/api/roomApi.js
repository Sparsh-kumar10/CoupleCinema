// ── Mock room data for frontend-only testing ────────────────────────────────────
const mockRooms = {};

// Helper to generate random room code (6 alphanumeric)
const generateRoomCode = () => {
  return Math.random().toString(36).substring(2, 8).toUpperCase();
};

// ── Create Room: Mock implementation ────────────────────────────────────────────
export const createRoom = async (data) => {
  // Mock implementation: Generate a random room code and return success
  const roomCode = generateRoomCode();
  const mockRoom = {
    roomCode,
    roomName: data.roomName,
    streamUrl: data.streamUrl,
    isPrivate: data.isPrivate,
    createdAt: new Date().toISOString(),
    messages: [],
    participants: [{ id: 'mock-user-123', name: 'Test User' }],
  };
  mockRooms[roomCode] = mockRoom;

  // Return response in the same format as the backend
  return Promise.resolve({
    data: {
      data: {
        room: mockRoom,
      },
    },
  });
};

// ── Get Room: Mock implementation ───────────────────────────────────────────────
export const getRoom = async (roomCode) => {
  // Return mock room or create a new one
  const room = mockRooms[roomCode] || {
    roomCode,
    roomName: 'Mock Room',
    streamUrl: 'https://example.com/stream',
    isPrivate: false,
    createdAt: new Date().toISOString(),
    messages: [],
    participants: [{ id: 'mock-user-123', name: 'Test User' }],
  };
  
  return Promise.resolve({
    data: {
      data: { room },
    },
  });
};

// ── Join Room: Mock implementation ──────────────────────────────────────────────
export const joinRoom = async (data) => {
  const room = mockRooms[data.roomCode] || {
    roomCode: data.roomCode,
    roomName: 'Mock Room',
    streamUrl: 'https://example.com/stream',
    isPrivate: false,
    createdAt: new Date().toISOString(),
    messages: [],
    participants: [{ id: 'mock-user-123', name: 'Test User' }],
  };

  return Promise.resolve({
    data: {
      data: { room },
    },
  });
};

// ── Delete Room: Mock implementation ────────────────────────────────────────────
export const deleteRoom = async (roomCode) => {
  delete mockRooms[roomCode];
  
  return Promise.resolve({
    data: {
      data: { success: true },
    },
  });
};

// ── Get Invite Link: Mock implementation ────────────────────────────────────────
export const getInviteLink = async (roomCode) => {
  return Promise.resolve({
    data: {
      data: {
        link: `http://localhost:3000/join?roomCode=${roomCode}`,
      },
    },
  });
};

// ── Update Room Status: Mock implementation ─────────────────────────────────────
export const updateRoomStatus = async (roomCode, status) => {
  const room = mockRooms[roomCode];
  if (room) {
    room.status = status;
  }

  return Promise.resolve({
    data: {
      data: { room },
    },
  });
};
