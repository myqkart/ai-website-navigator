import axios from 'axios';
import { ChatRequest, ChatResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const chatAPI = {
  sendMessage: async (request: ChatRequest): Promise<ChatResponse> => {
    const response = await apiClient.post<ChatResponse>('/api/chat', request);
    return response.data;
  },

  healthCheck: async (): Promise<{ status: string; api_key_configured: boolean }> => {
    const response = await apiClient.get('/api/health');
    return response.data;
  },
};

export default apiClient;
