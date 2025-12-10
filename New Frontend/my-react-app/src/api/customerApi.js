import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const getAllCustomers = async () => {
  const response = await axios.get(`${API_BASE_URL}/customers/all`, getAuthHeaders());
  return response.data;
};

export const getCustomerById = async (id) => {
  const response = await axios.get(`${API_BASE_URL}/customers/${id}`, getAuthHeaders());
  return response.data;
};

export const updateCustomer = async (id, customerData) => {
  const response = await axios.put(`${API_BASE_URL}/customers/${id}`, customerData, getAuthHeaders());
  return response.data;
};

export const deleteCustomer = async (id) => {
  const response = await axios.delete(`${API_BASE_URL}/customers/${id}`, getAuthHeaders());
  return response.data;
};
