import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';

const api = axios.create({
  baseURL: API_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getImportHistory = async (page = 1, limit = 20) => {
  try {
    const response = await api.get('/api/import/history', {
      params: { page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching import history:', error);
    throw error;
  }
};

export const triggerImport = async () => {
  try {
    const response = await api.post('/api/import/trigger');
    return response.data;
  } catch (error) {
    console.error('Error triggering import:', error);
    throw error;
  }
};

export const getJobs = async (page = 1, limit = 20) => {
  try {
    const response = await api.get('/api/jobs', {
      params: { page, limit },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching jobs:', error);
    throw error;
  }
};

export default api;
