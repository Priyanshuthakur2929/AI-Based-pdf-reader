import api from './axios';

export const askQuestion = (payload) => api.post('/chats/ask', payload).then((r) => r.data);
