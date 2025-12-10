import axios from "axios";

const API_BASE_URL = "http://localhost:4444/connections";
const token = localStorage.getItem("token");

const headers = {
  "Content-Type": "application/json",
  ...(token && { Authorization: `Bearer ${token}` }),
};

// ✅ Fetch all connections (admin)
export const getAllConnections = async () => {
  const response = await axios.get(API_BASE_URL, { headers });
  return response.data;
};

// ✅ Fetch connections by customer ID
export const getConnectionsByCustomer = async (customerId) => {
  const response = await axios.get(`${API_BASE_URL}/customer/${customerId}`, {
    headers,
  });
  return response.data;
};

// ✅ Fetch a single connection by ID
export const getConnectionById = async (connectionId) => {
  const response = await axios.get(`${API_BASE_URL}/byId/${connectionId}`, {
    headers,
  });
  return response.data;
};

// ✅ Create a new connection
export const createConnection = async (id, planId) => {
  const response = await axios.post(
    API_BASE_URL,
    null,
    {
      params: { id, planId },
      headers,
    }
  );
  return response.data;
};

// ✅ Delete a connection
export const deleteConnection = async (connectionId) => {
  const response = await axios.delete(`${API_BASE_URL}/${connectionId}`, {
    headers,
  });
  return response.data;
};
