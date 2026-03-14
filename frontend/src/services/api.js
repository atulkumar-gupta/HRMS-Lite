// import axios from 'axios';
// import toast from 'react-hot-toast';

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Response interceptor
// api.interceptors.response.use(
//   response => response,
//   error => {
//     const message = error.response?.data?.detail || error.response?.data?.message || 'An error occurred';
//     toast.error(message);
//     return Promise.reject(error);
//   }
// );

// export const employeeApi = {
//   getAll: () => api.get('/employees'),
//   getById: (id) => api.get(`/employees/${id}`),
//   create: (data) => api.post('/employees', data),
//   delete: (id) => api.delete(`/employees/${id}`),
// };

// export const attendanceApi = {
//   getAll: () => api.get('/attendance'),
//   getByEmployee: (employeeId, filters = {}) => {
//     const params = new URLSearchParams();
//     if (filters.startDate) params.append('start_date', filters.startDate);
//     if (filters.endDate) params.append('end_date', filters.endDate);
//     const queryString = params.toString();
//     return api.get(`/attendance/employee/${employeeId}${queryString ? `?${queryString}` : ''}`);
//   },
//   mark: (data) => api.post('/attendance', data),
// };

// export default api;
// =========================
// import axios from 'axios';
// import toast from 'react-hot-toast';

// const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:8000/api';

// const api = axios.create({
//   baseURL: API_URL,
//   headers: {
//     'Content-Type': 'application/json',
//   },
// });

// // Response interceptor
// api.interceptors.response.use(
//   response => response,
//   error => {
//     let message = 'An error occurred';
    
//     if (error.response?.data?.detail) {
//       message = error.response.data.detail;
//     } else if (error.response?.data?.message) {
//       message = error.response.data.message;
//     } else if (error.message) {
//       message = error.message;
//     }
    
//     toast.error(String(message));
//     return Promise.reject(error);
//   }
// );

// export const employeeApi = {
//   getAll: () => api.get('/employees'),
//   getById: (id) => api.get(`/employees/${id}`),
//   create: (data) => api.post('/employees', data),
//   delete: (id) => api.delete(`/employees/${id}`),
// };

// export const attendanceApi = {
//   getAll: () => api.get('/attendance'),
//   getByEmployee: (employeeId, filters = {}) => {
//     const params = new URLSearchParams();
//     if (filters.start_date) params.append('start_date', filters.start_date);
//     if (filters.end_date) params.append('end_date', filters.end_date);
//     const queryString = params.toString();
//     return api.get(`/attendance/employee/${employeeId}${queryString ? `?${queryString}` : ''}`);
//   },
//   mark: (data) => api.post('/attendance', data),
// };

// export default api;
// =========================
import axios from "axios";
import toast from "react-hot-toast";

const API_URL = process.env.REACT_APP_API_URL || "http://localhost:8000/api";

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Response interceptor: Global error handling ke liye (Duplicate entries aur 404s handle karega)
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error("API Error:", error);

    let message = "An error occurred";

    // Backend se aane wale specific error messages (jaise Duplicate key error: E11000)
    if (error.response?.data?.detail) {
      message = error.response.data.detail;
    } else if (error.response?.data?.message) {
      message = error.response.data.message;
    } else if (error.message) {
      message = error.message;
    }

    // Error toast notification dikhane ke liye
    toast.error(String(message));
    return Promise.reject(error);
  }
);

// Employee Management APIs
export const employeeApi = {
  getAll: () => api.get("/employees/"), 
  getById: (id) => api.get(`/employees/${id}/`),
  create: (data) => api.post("/employees/", data),
  delete: (id) => api.delete(`/employees/${id}/`),
};

// Attendance Management APIs
export const attendanceApi = {
  // ✅ Dashboard calls this: Sabhi attendance records fetch karne ke liye
  getAll: () => api.get("/attendance/"),

  // ✅ Attendance page calls this: Employee history with Date Filters
  getByEmployee: (id, filters = {}) => 
    api.get(`/attendance/employee/${id}/`, {
      params: {
        startDate: filters.startDate, 
        endDate: filters.endDate
      }
    }),

  // ✅ New attendance record save karega (Trailing slash handles 307 redirects)
  mark: (data) => api.post("/attendance/", data),
};

export default api;