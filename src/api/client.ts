import axios from 'axios';

const isProd = import.meta.env.PROD;
const baseURL = import.meta.env.VITE_API_URL || (isProd ? 'https://inari-80s3.onrender.com' : 'http://127.0.0.1:8001');
export const apiClient = axios.create({
  baseURL,
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json',
  },
});

apiClient.interceptors.request.use((config) => {
  try {
    const authStr = localStorage.getItem('cg_auth');
    if (authStr) {
      const auth = JSON.parse(authStr);
      if (auth.operatorId) {
        config.headers['X-Operator-ID'] = auth.operatorId;
      }
      if (auth.plan) {
        config.headers['X-User-Plan'] = auth.plan;
      }
    }
  } catch (e) {
    console.warn('Failed to parse auth for headers', e);
  }
  return config;
});

export const getWebSocketUrl = (simulationId: string) => {
  const currentBase = String(apiClient.defaults.baseURL || baseURL).replace(/\/$/, '');
  const protocol = currentBase.startsWith('https') ? 'wss' : 'ws';
  const host = currentBase.replace(/^https?:\/\//, '');
  return `${protocol}://${host}/ws/simulation/${simulationId}`;
};
