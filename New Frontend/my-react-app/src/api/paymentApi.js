import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const makePayment = async (billId, amountPaid) => {
  const response = await axios.post(
    `${API_BASE_URL}/payments/pay/${billId}`,
    null,
    {
      params: { amountPaid },
      ...getAuthHeaders()
    }
  );
  return response.data;
};

export const getAllPayments = async () => {
  const response = await axios.get(`${API_BASE_URL}/payments`, getAuthHeaders());
  return response.data;
};

export const getPaymentById = async (paymentId) => {
  const response = await axios.get(`${API_BASE_URL}/payments/${paymentId}`, getAuthHeaders());
  return response.data;
};
