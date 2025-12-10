import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const getAllDunningRules = async () => {
  const response = await axios.get(`${API_BASE_URL}/dunning-rules`, getAuthHeaders());
  return response.data;
};

export const getDunningRuleById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/dunning-rules/${id}`, getAuthHeaders());
  return response.data;
};

export const createDunningRule = async (ruleData) => {
  const response = await axios.post(`${API_BASE_URL}/dunning-rules`, ruleData, getAuthHeaders());
  return response.data;
};

export const updateDunningRule = async (id, ruleData) => {
  const response = await axios.put(`${API_BASE_URL}/dunning-rules/${id}`, ruleData, getAuthHeaders());
  return response.data;
};

export const deleteDunningRule = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/dunning-rules/${id}`, getAuthHeaders());
  return response.data;
};