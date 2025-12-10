import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

// ✅ Run Dunning Manually
export const runDunning = async () => {
  await axios.post(`${API_BASE_URL}/dunning/run`, getAuthHeaders());
};

// ✅ Fetch Dunning Logs
export const getDunningLogs = async () => {
  const response = await axios.get(`${API_BASE_URL}/dunning/logs`, getAuthHeaders());
  return response.data;
};
