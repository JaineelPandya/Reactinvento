import axios from "axios";

// Create an axios instance with default config
const api = axios.create({
  baseURL: "http://localhost:8000/api", // Django runs on port 8000 by default
  headers: {
    "Content-Type": "application/json",
  },
});

// Add a request interceptor to include the auth token in requests
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("access_token");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    console.error("API Request Error:", error);
    return Promise.reject(error);
  }
);

// Add a response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const originalRequest = error.config;

    // If the error is 401 and we haven't already tried to refresh the token
    if (error.response && error.response.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      try {
        const refreshToken = localStorage.getItem("refresh_token");
        if (!refreshToken) {
          // No refresh token available, redirect to login
          window.location.href = "/login";
          return Promise.reject(error);
        }

        // Try to refresh the token
        const response = await axios.post(
          "http://localhost:8000/api/accounts/token/refresh/",
          {
            refresh: refreshToken,
          }
        );

        // Save the new tokens
        const { access, refresh } = response.data;
        localStorage.setItem("access_token", access);
        if (refresh) {
          localStorage.setItem("refresh_token", refresh);
        }

        // Update the authorization header
        originalRequest.headers.Authorization = `Bearer ${access}`;

        // Retry the original request with the new token
        return api(originalRequest);
      } catch (error) {
        // If refresh fails, redirect to login
        console.error("Token refresh failed:", error);
        localStorage.removeItem("access_token");
        localStorage.removeItem("refresh_token");
        window.location.href = "/login";
        return Promise.reject(error);
      }
    }

    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (email, password) => api.post("/accounts/login/", { email, password }),

  register: (userData) => api.post("/accounts/register/", userData),

  logout: () => api.post("/accounts/logout/"),

  getProfile: () => api.get("/accounts/profile/"),
};

// Inventory API
export const inventoryAPI = {
  getInventory: (params = {}) => api.get("/inventory/", { params }),

  getItem: (id) => api.get(`/inventory/${id}/`),

  createItem: (itemData) => api.post("/inventory/", itemData),

  updateItem: (id, itemData) => api.put(`/inventory/${id}/`, itemData),

  deleteItem: (id) => api.delete(`/inventory/${id}/`),
};

// Dashboard API
export const dashboardAPI = {
  getStats: () => api.get("/dashboard/stats/"),

  getLowStockItems: () => api.get("/dashboard/low-stock/"),

  getRecentActivity: () => api.get("/dashboard/recent-activity/"),
};

export default api;
