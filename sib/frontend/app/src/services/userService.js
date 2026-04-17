import axios from "axios";
// import { registerUser } from './userService';

const API_URL = "http://127.0.0.1:5000"; 


export async function registerUser(name, email, mobile_no, course_id) {
  const response = await fetch("http://127.0.0.1:5000/student/register-to-course", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      name,
      email,
      mobile_no,
      course_id,
    }),
  });

  return response.json();
}


export const loginUser = async (email, password) => {

  const response = await axios.post(
    "http://localhost:5000/users/login",
    { email, password }
  )

  // ✅ THIS LINE WAS MISSING
  return response.data
}


// All courses
export const getAllCourses = async () => {
  try {
    const response = await axios.get(
      `${API_URL}/activecourses/all-active-courses`
    );

    return {
      status: "success",
      data: response.data.data,
    };
  } catch (error) {
    console.error("Error fetching courses", error);
    return {
      status: "error",
      data: [],
    };
  }
};

// Enrolled students 
export async function getEnrolledStudents(token, courseId = "All") { 

  const URL = API_URL + "/admin/enrolled-students";

  const response = await axios.get(URL, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
    params: {
      courseId,   
    },
  });

    return response.data; 
  }


// Change password
    export async function changePassword(newPassword, confirmPassword, token) {
      const URL = API_URL + "/student/change-password";

      const body = {
        newPassword: newPassword,        
        confirmPassword: confirmPassword 
      };

      const headers = {
        Authorization: `Bearer ${token}`
      };

      const response = await axios.put(URL, body, { headers });
      return response.data;
}


//All videos
export const getAllVideos = async () => {
  try {
    const token = localStorage.getItem("token");

    if (!token) {
      return {
        status: "error",
        data: [],
      };
    }

    const response = await axios.get(
      `${API_URL}/videos/all-videos`,
      {
        headers: {
          Authorization: `Bearer ${token}`, // change if backend differs
        },
      }
    );

    return {
      status: "success",
      data: response.data.data,
    };
  } catch (error) {
    console.error("Error fetching videos", error);

    // auto logout on token expiry
    if (error.response?.status === 401) {
      localStorage.clear();
      window.location.href = "/login";
    }

    return {
      status: "error",
      data: [],
    };
  }
};
