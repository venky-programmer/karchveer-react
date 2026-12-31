import axios from "axios";

// Create Axios instance
const API = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "/api",
  headers: {
    "Content-Type": "application/json",
  },
});

// Helper to retrieve auth token from either localStorage or sessionStorage (for Remember Me)
export const getStoredToken = () => {
  return localStorage.getItem("token") || sessionStorage.getItem("token");
};

export const setStoredToken = (token, rememberMe = false) => {
  if (rememberMe) {
    localStorage.setItem("token", token);
    sessionStorage.removeItem("token");
  } else {
    sessionStorage.setItem("token", token);
    localStorage.removeItem("token");
  }
};

export const removeStoredToken = () => {
  localStorage.removeItem("token");
  sessionStorage.removeItem("token");
};

// Request interceptor: attach Bearer token if present
API.interceptors.request.use(
  (config) => {
    const token = getStoredToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

// Response interceptor: handle 401s cleanly
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      // If unauthorized on a protected endpoint, clear stale token
      const isAuthEndpoint =
        error.config?.url?.includes("/auth/login") ||
        error.config?.url?.includes("/auth/register") ||
        error.config?.url?.includes("/auth/forgot-password") ||
        error.config?.url?.includes("/auth/reset-password");

      if (!isAuthEndpoint) {
        removeStoredToken();
      }
    }
    return Promise.reject(error);
  }
);

// Auth endpoints
export const authAPI = {
  register: (userData) => API.post("/auth/register", userData),
  login: (credentials) => API.post("/auth/login", credentials),
  getMe: () => API.get("/auth/me"),
  updateProfile: (profileData) => API.put("/auth/profile", profileData),
  updateAvatar: (formData) =>
    API.put("/auth/avatar", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  changePassword: (passwords) => API.put("/auth/change-password", passwords),
  forgotPassword: (email) => API.post("/auth/forgot-password", { email }),
  resetPassword: (token, password) =>
    API.post(`/auth/reset-password/${token}`, { password }),
};

// Transactions endpoints
export const transactionsAPI = {
  getAll: () => API.get("/transactions"),
  create: (data) => {
    if (data instanceof FormData) {
      return API.post("/transactions", data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }
    return API.post("/transactions", data);
  },
  update: (id, data) => {
    if (data instanceof FormData) {
      return API.put(`/transactions/${id}`, data, {
        headers: { "Content-Type": "multipart/form-data" },
      });
    }
    return API.put(`/transactions/${id}`, data);
  },
  delete: (id) => API.delete(`/transactions/${id}`),
  uploadReceipt: (formData) =>
    API.post("/transactions/upload-receipt", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
};

// Budgets endpoints
export const budgetsAPI = {
  getAll: () => API.get("/budgets"),
  create: (budgetData) => API.post("/budgets", budgetData),
  update: (id, budgetData) => API.put(`/budgets/${id}`, budgetData),
  delete: (id) => API.delete(`/budgets/${id}`),
};

// Goals endpoints
export const goalsAPI = {
  getAll: () => API.get("/goals"),
  create: (goalData) => API.post("/goals", goalData),
  update: (id, goalData) => API.put(`/goals/${id}`, goalData),
  delete: (id) => API.delete(`/goals/${id}`),
  addContribution: (id, contribution) =>
    API.post(`/goals/${id}/contributions`, contribution),
};

// Seed endpoint
export const seedAPI = {
  seedDummyData: (reset = true) => API.post("/seed", { reset }),
};

export default API;

