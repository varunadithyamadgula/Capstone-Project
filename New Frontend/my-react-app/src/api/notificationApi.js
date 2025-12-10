import axios from 'axios';
import { API_BASE_URL } from '../utils/constants';
import { getAuthHeaders } from '../utils/auth';

export const getAllNotifications = async () => {
  const response = await axios.get(`${API_BASE_URL}/notifications`, getAuthHeaders());
  return response.data;
};

export const sendNotification = async (customerId, channel, message) => {
  const response = await axios.post(
    `${API_BASE_URL}/notifications/send`,
    null,
    {
      params: { customerId, channel, message },
      ...getAuthHeaders()
    }
  );
  return response.data;
};
