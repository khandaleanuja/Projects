import axios from "axios";

const BASE_URL = "http://localhost:5000/videos";

// ✅ ADD THIS FUNCTION HERE (TOP OF FILE)
const getAuthHeaders = () => {
  const token = localStorage.getItem("token");

  return {
    Authorization: `Bearer ${token}`,
    "Content-Type": "application/json",
  };
};

// ✅ GET all videos
export const getVideos = (courseId) => {
  if (courseId) {
    return axios.get(
      `${BASE_URL}/all-videos?course_id=${courseId}`,
      { headers: getAuthHeaders() }
    );
  }

  return axios.get(`${BASE_URL}/all-videos`, {
    headers: getAuthHeaders(),
  });
};

// export const getVideos = async () => {
//   const res = await axios.get(${BASE_URL}/videos/all-videos);
//   return res.data;
// };



// // 🔹 ADD VIDEO (ADMIN)
// export const addVideo = async (data) => {
//   const token = sessionStorage.getItem("token");

//   const res = await axios.post(${BASE_URL}/videos/add, data){
//       headers: {
//         Authorization: Bearer ${token},
//       },
//     }
//   );

//   return res.data;
// };



// ✅ ADD video
export const addVideo = (videoData) => {
  return axios.post(`${BASE_URL}/add`, videoData, {
    headers: getAuthHeaders(),
  });
};

// ✅ DELETE video
export const deleteVideo = (videoId) => {
  return axios.delete(`${BASE_URL}/delete/${videoId}`, {
    headers: getAuthHeaders(),
  });
};

// ✅ UPDATE video
export const updateVideo = (videoId, videoData) => {
  return axios.put(
    `${BASE_URL}/update/${videoId}`,
    videoData,
    {
      headers: getAuthHeaders(),
    }
  );
};

