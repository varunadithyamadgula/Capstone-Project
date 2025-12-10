import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const generatePrepaidBill = async (connectionId) => {
  const response = await axios.post(`${API_BASE_URL}/bills/generate/prepaid/${connectionId}`, null, getAuthHeaders());
  return response.data;
};

export const generatePostpaidBill = async (connectionId) => {
  const response = await axios.post(`${API_BASE_URL}/bills/generate/postpaid/${connectionId}`, null, getAuthHeaders());
  return response.data;
};

export const getAllBills = async () => {
  const response = await axios.get(`${API_BASE_URL}/bills`, getAuthHeaders());
  return response.data;
};

export const getBillById = async (billId) => {
  const response = await axios.get(`${API_BASE_URL}/bills/${billId}`, getAuthHeaders());
  return response.data;
};

