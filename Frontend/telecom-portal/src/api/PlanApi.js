import axios from "axios";

const API_BASE_URL = "http://localhost:4444";

const getToken = () => localStorage.getItem("token");

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json"
  }
});

// Add Authorization header if token exists
axiosInstance.interceptors.request.use(config => {
  const token = getToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const fetchAllPlans = async () => {
  const response = await axiosInstance.get("/plans");
  return response.data;
};

export const fetchPlanById = async (planId) => {
  const response = await axiosInstance.get(`/plans/${planId}`);
  return response.data;
};

export const createPlan = async (plan) => {
  const response = await axiosInstance.post("/plans", plan);
  return response.data;
};

export const updatePlan = async (planId, plan) => {
  const response = await axiosInstance.put(`/plans/${planId}`, plan);
  return response.data;
};

export const deletePlan = async (planId) => {
  await axiosInstance.delete(`/plans/${planId}`);
};

export const createConnection = async (planId) => {
  const customerId = localStorage.getItem("id");
  const response = await axiosInstance.post(`/connections`, null, {
    params: { id: customerId, planId }
  });
  return response.data;
};
export const fetchConnectionsByCustomerId = async (customerId) => {
  const response = await axiosInstance.get(`/connections/customer/${customerId}`);
  return response.data;
};
export const generatePrepaidBill = async (connectionId) => {
  const customerId = localStorage.getItem("id");
  const response = await axiosInstance.post(`/bills/generate/prepaid/${connectionId}`, null, {
    params: { id: customerId }
  });
  return response.data;
};

