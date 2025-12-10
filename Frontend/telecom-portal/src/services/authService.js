import api from "./api";

export const login = async (identifier, password, role) => {
  try {
    let res;

    if (role.toLowerCase() === "admin") {
      res = await api.post(
        `/auth/admin/login?username=${encodeURIComponent(identifier)}&password=${encodeURIComponent(password)}`
      );
    } else {
      res = await api.post("/auth/customer/login", {
        email: identifier,
        password,
      });
    }

    return res.data;
  } catch (error) {
    console.error("Login failed:", error.response?.data || error.message);
    throw error;
  }
};

export const registerCustomer = async (data) => {
  try {
    const res = await api.post("/auth/customer/register", data);
    return res.data;
  } catch (error) {
    console.error("Registration failed:", error.response?.data || error.message);
    throw error;
  }
};
