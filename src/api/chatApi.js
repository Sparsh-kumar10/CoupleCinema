import api from './axiosInstance';

export const sendMessage    = (data)     => api.post('/chat/send', data);
export const getChatHistory = (roomCode, page = 1, limit = 50) =>
  api.get(`/chat/${roomCode}?page=${page}&limit=${limit}`);
