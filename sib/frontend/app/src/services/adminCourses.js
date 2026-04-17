// import axios from "axios";
// import config from "./config.js";

// // Create Axios instance with base URL
// const api = axios.create({
//   baseURL: config.BASE_URL,
// });

// api.interceptors.request.use(
//   (req) => {
//     const token = sessionStorage.getItem("token");
//     if (token) {
//       req.headers.Authorization = `Bearer ${token}`;
//     }
//     return req;
//   },
//   (error) => Promise.reject(error)
// );

// // Get all courses
// export async function getAllCourses() {
//   try {
//     const response = await api.get("/courses/all-courses");
//     return response.data;
//   } catch (error) {
//     console.error("Error fetching courses:", error);
//     return { status: "error", message: error.message };
//   }
// }

// // Get single course by ID
// export async function getCourseById(course_id) {
//   try {
//     const response = await api.get(`/courses/${course_id}`);
//     return response.data;
//   } catch (error) {
//     console.error(`Error fetching course ${course_id}:`, error);
//     return { status: "error", message: error.message };
//   }
// }

// // FIXED HERE
// export async function addCourse(courseData) {
//   try {
//     const response = await api.post("/courses/add", courseData);
//     return response.data;
//   } catch (error) {
//     console.error("Error adding course:", error);
//     return { status: "error", message: error.message };
//   }
// }

// // Update existing course
// export async function updateCourse(course_id, courseData) {
//   try {
//     const response = await api.put(
//       `/courses/update/${course_id}`,
//       courseData
//     );
//     return response.data;
//   } catch (error) {
//     console.error("Update error:", error);
//     return { status: "error", message: error.message };
//   }
// }

// // Delete course
// export async function deleteCourse(course_id) {
//   try {
//     const response = await api.delete("/courses/delete", {
//       params: { course_id },
//     });
//     return response.data;
//   } catch (error) {
//     console.error(`Error deleting course ${course_id}:`, error);
//     return { status: "error", message: error.message };
//   }
// }





// import axios from "axios";
// import config from "./config.js";

// // Axios instance
// const api = axios.create({
//   baseURL: config.BASE_URL,
// });

// // ✅ JWT interceptor – localStorage वापर
// api.interceptors.request.use(
//   (req) => {
//     const token = localStorage.getItem("token"); // 🔥 FIX
//     if (token) {
//       req.headers.Authorization = `Bearer ${token}`;
//     }
//     return req;
//   },
//   (error) => Promise.reject(error)
// );

// // Get all courses
// export async function getAllCourses() {
//   try {
//     const res = await api.get("/courses/all-courses");
//     return res.data;
//   } catch (err) {
//     console.error(err);
//     return { status: "error", message: "Failed to fetch courses" };
//   }
// }

// // Add course
// export async function addCourse(courseData) {
//   try {
//     const res = await api.post("/courses/add", courseData); // ✅ backend path
//     return res.data;
//   } catch (err) {
//     console.error(err);
//     return { status: "error", message: "Failed to add course" };
//   }
// }

// // Update course
// export async function updateCourse(course_id, courseData) {
//   try {
//     const res = await api.put(`/courses/update/${course_id}`, courseData);
//     return res.data;
//   } catch (err) {
//     console.error(err);
//     return { status: "error", message: "Failed to update course" };
//   }
// }

// // Delete course
// export async function deleteCourse(course_id) {
//   try {
//     const res = await api.delete(`/courses/delete`, {
//       params: { course_id },
//     });
//     return res.data;
//   } catch (err) {
//     console.error(err);
//     return { status: "error", message: "Failed to delete course" };
//   }
// }










import axios from "axios";
import config from "./config.js";

const api = axios.create({
  baseURL: config.BASE_URL,
});

// ✅ JWT interceptor
api.interceptors.request.use(
  (req) => {
    const token = localStorage.getItem("token");
    if (token) {
      req.headers.Authorization = `Bearer ${token}`;
    }
    return req;
  },
  (error) => Promise.reject(error)
);

// ================= COURSES APIs =================

// GET ALL
export async function getAllCourses() {
  const res = await api.get("/courses/all-courses");
  return res.data;
}

// ADD
export async function addCourse(courseData) {
  const res = await api.post("/courses/add", courseData);
  return res.data;
}

// ✅ UPDATE (PATH VARIABLE FIX)
export async function updateCourse(course_id, courseData) {
  const res = await api.put(`/courses/update/${course_id}`, courseData);
  return res.data;
}

// ✅ DELETE (PATH VARIABLE FIX)
export async function deleteCourse(course_id) {
  const res = await api.delete(`/courses/delete/${course_id}`);
  return res.data;
}
