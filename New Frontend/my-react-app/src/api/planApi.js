import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const getAllPlans = async () => {
  const response = await axios.get(`${API_BASE_URL}/plans`, getAuthHeaders());
  return response.data;
};

export const getPlanById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/plans/${id}`, getAuthHeaders());
  return response.data;
};

export const createPlan = async (planData) => {
  const response = await axios.post(`${API_BASE_URL}/plans`, planData, getAuthHeaders());
  return response.data;
};

export const updatePlan = async (id, planData) => {
  const response = await axios.put(`${API_BASE_URL}/plans/${id}`, planData, getAuthHeaders());
  return response.data;
};

export const deletePlan = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/plans/${id}`, getAuthHeaders());
  return response.data;
};
