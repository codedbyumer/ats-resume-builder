import axios from "axios";

const API = axios.create({
  baseURL: "/api",
  headers: { "Content-Type": "application/json" },
});

// Auto-attach JWT token to every request
API.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

// Auto-logout on 401
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");
      window.location.href = "/login";
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authAPI = {
  register: (data) => API.post("/auth/register", data),
  login: (data) => API.post("/auth/login", data),
  getMe: () => API.get("/auth/me"),
};

// Resume APIs
export const resumeAPI = {
  getAll: () => API.get("/resumes"),
  getOne: (id) => API.get(`/resumes/${id}`),
  create: (data) => API.post("/resumes", data),
  update: (id, data) => API.put(`/resumes/${id}`, data),
  delete: (id) => API.delete(`/resumes/${id}`),
};

// AI APIs
export const aiAPI = {
  atsCheck: (resumeId) => API.post(`/ai/ats-check/${resumeId}`),
  jobMatch: (resumeId, jobDescription) => API.post(`/ai/job-match/${resumeId}`, { jobDescription }),
  improveBullet: (bullet, jobRole) => API.post("/ai/improve-bullet", { bullet, jobRole }),
  generateSummary: (data) => API.post("/ai/generate-summary", data),
  parsePDF: (formData) => API.post("/ai/parse-pdf", formData, { headers: { "Content-Type": "multipart/form-data" } }),
};

export default API;
