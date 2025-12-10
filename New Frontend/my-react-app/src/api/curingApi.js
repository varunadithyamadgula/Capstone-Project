import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const triggerCuring = async () => {
  const response = await axios.post(`${API_BASE_URL}/curing`, null, getAuthHeaders());
  return response.data;
};

export const getAllCuringLogs = async () => {
  const response = await axios.get(`${API_BASE_URL}/curing/logs`, getAuthHeaders());
  return response.data;
};