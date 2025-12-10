import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const createConnection = async (customerId, planId) => {
  const response = await axios.post(
    `${API_BASE_URL}/connections`,
    null,
    {
      params: { id: customerId, planId },
      ...getAuthHeaders()
    }
  );
  return response.data;
};

export const getConnectionsByCustomer = async (customerId) => {
  const response = await axios.get(`${API_BASE_URL}/connections/customer/${customerId}`, getAuthHeaders());
  return response.data;
};

export const getAllConnections = async () => {
  const response = await axios.get(`${API_BASE_URL}/connections`, getAuthHeaders());
  return response.data;
};

export const getConnectionById = async (connectionId) => {
  const response = await axios.get(`${API_BASE_URL}/connections/byId/${connectionId}`, getAuthHeaders());
  return response.data;
};

export const unsubscribeConnection = async (connectionId) => {
  const response = await axios.delete(`${API_BASE_URL}/connections/unsubscribe/${connectionId}`, getAuthHeaders());
  return response.data;
};
export const runDunningEngine = async () => {
  return await axios.post(`${API_BASE_URL}/dunning/run`, null, getAuthHeaders());
};
export const deleteConnection = async (connectionId) => {
  const response = await axios.delete(`${API_BASE_URL}/connections/${connectionId}`, getAuthHeaders());
  return response.data;
};
