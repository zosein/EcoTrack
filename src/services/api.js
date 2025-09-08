import axios from 'axios';
import { toast } from 'react-hot-toast';

// Detect base URL from environment or fall back to relative path for reverse proxy
const API_BASE_URL = process.env.REACT_APP_API_BASE_URL || '/api/v1';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
});

// Interceptor para tratamento de erros
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    const message =
      error?.response?.data?.message ||
      error?.response?.data?.detail ||
      error?.message ||
      'Erro inesperado ao comunicar com o servidor.';
    toast.error(String(message));
    return Promise.reject(error);
  }
);

export default api;