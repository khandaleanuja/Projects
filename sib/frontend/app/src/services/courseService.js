import axios from "axios";

const BASE_URL = "http://localhost:5000/courses";

// 🔐 For protected APIs (Admin / Student)
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// ================= ADMIN / PROTECTED =================

// Get all courses (Admin)
export const getCourses = () => {
  return axios.get(`${BASE_URL}/all-courses`, {
    headers: getAuthHeaders(),
  });
};

// ================= PUBLIC =================

// Get available courses for Home page (NOT enrolled check)
export const getPublicCourses = () => {
  return axios.get(`${BASE_URL}/public`, {
    headers: getAuthHeaders(), // still passing token (safe)
  });
};
