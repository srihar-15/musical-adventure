import axios from 'axios';

const API_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

const axiosInstance = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export const authService = {
  login: async (email, password) => {
    const response = await axiosInstance.post('/auth/login', { email, password });
    if (response.data.token) {
      localStorage.setItem('token', response.data.token);
      localStorage.setItem('user', JSON.stringify(response.data));
    }
    return response.data;
  },
  logout: () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  },
  getCurrentUser: () => {
    const userStr = localStorage.getItem('user');
    return userStr ? JSON.parse(userStr) : null;
  }
};

export const employeeService = {
  getAll: async () => {
    const response = await axiosInstance.get('/employees');
    return response.data;
  },
  create: async (employeeData) => {
    const response = await axiosInstance.post('/employees', employeeData);
    return response.data;
  },
  update: async (id, data) => {
    const response = await axiosInstance.patch(`/employees/${id}`, data);
    return response.data;
  },
  delete: async (id) => {
    const response = await axiosInstance.delete(`/employees/${id}`);
    return response.data;
  }
};

export const leaveService = {
  create: async (leaveData) => {
    const response = await axiosInstance.post('/leaves', leaveData);
    return response.data;
  },
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await axiosInstance.get(`/leaves?${params}`);
    return response.data;
  },
  getMyLeaves: async () => {
    const response = await axiosInstance.get('/leaves/my');
    return response.data;
  },
  approve: async (id) => {
    const response = await axiosInstance.patch(`/leaves/${id}/approve`);
    return response.data;
  },
  reject: async (id, reason) => {
    const response = await axiosInstance.patch(`/leaves/${id}/reject`, { reason });
    return response.data;
  }
};

export const attendanceService = {
  checkIn: async () => {
    const response = await axiosInstance.post('/attendance/checkin');
    return response.data;
  },
  checkOut: async () => {
    const response = await axiosInstance.post('/attendance/checkout');
    return response.data;
  },
  getMyAttendance: async () => {
    const response = await axiosInstance.get('/attendance/my');
    return response.data;
  },
  getAll: async (date?: string) => {
    const params = date ? `?date=${date}` : '';
    const response = await axiosInstance.get(`/attendance${params}`);
    return response.data;
  }
};

export const auditService = {
  getLogs: async (filters = {}) => {
    const params = new URLSearchParams(filters).toString();
    const response = await axiosInstance.get(`/audit?${params}`);
    return response.data;
  }
};

export const performanceService = {
  create: async (reviewData) => {
    const response = await axiosInstance.post('/performance', reviewData);
    return response.data;
  },
  getEmployeeReviews: async (id) => {
    const response = await axiosInstance.get(`/performance/employee/${id}`);
    return response.data;
  },
  getAll: async () => {
    const response = await axiosInstance.get('/performance');
    return response.data;
  }
};

export const notificationService = {
  getMyNotifications: async () => {
    const response = await axiosInstance.get('/notifications/my');
    return response.data;
  },
  markAsRead: async (id) => {
    const response = await axiosInstance.patch(`/notifications/${id}/read`);
    return response.data;
  }
};

export const aiService = {
  analyze: async () => {
    // Placeholder for AI analysis
    return { insight: "AI analysis service is currently unavailable." };
  }
};

// Unified API object for legacy support
export const api = {
  auth: authService,
  employees: employeeService,
  leaves: leaveService,
  attendance: attendanceService,
  audit: auditService,
  performance: performanceService,
  notifications: notificationService,
  ai: aiService,
  // Expose axios instance if needed, but preferably not
  init: async () => {
    // Mock init function to satisfy useStore if it calls api.init()
    // useStore calls api.init() in fetchInitialData?
    // Let's check useStore.ts
    // Yes: const data = await api.init();
    // So I need to implement init() that returns the aggregated data structure expected by useStore

    // Wait, useStore.ts I wrote earlier:
    // const [emps, leaves, att, reviews, notifs] = await Promise.all([...]);
    // It does NOT call api.init() anymore.
    // But the OLD useStore (mockData version) did.
    // My NEW useStore (Step 107) does NOT call api.init().

    // However, AdminDashboard might rely on something? No, AdminDashboard uses useStore.

    return {};
  }
};

export default axiosInstance;
