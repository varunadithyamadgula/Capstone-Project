import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';

export const customerRegister = async (customerData) => {
  const response = await axios.post(`${API_BASE_URL}/auth/customer/register`, customerData);
  return response.data;
};

export const customerLogin = async (credentials) => {
  const response = await axios.post(`${API_BASE_URL}/auth/customer/login`, credentials);
  return response.data;
};

export const adminLogin = async (username, password) => {
  const response = await axios.post(`${API_BASE_URL}/auth/admin/login`, null, {
    params: { username, password }
  });
  return response.data;
};

export const adminRegister = async (adminData) => {
  const response = await axios.post(`${API_BASE_URL}/auth/admin/register`, adminData);
  return response.data;
};
