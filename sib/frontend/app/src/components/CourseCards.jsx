import "./CourseCards.css";
import { useEffect, useState } from "react";
import { getAllCourses, getAllVideos } from "../services/userService";
import { useNavigate } from "react-router-dom";

export default function CourseCard() {
  const [courses, setCourses] = useState([]);
  const [videos, setVideos] = useState([]);
  const [selectedCourseId, setSelectedCourseId] = useState(null);
  const [loadingVideos, setLoadingVideos] = useState(false);

  const navigate = useNavigate();

  // 🔐 READ AUTH DATA
  const userRole = localStorage.getItem("role")?.toUpperCase(); // SAFE
  const token = localStorage.getItem("token");

  
  // LOAD COURSES
 
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const result = await getAllCourses();

    if (result.status === "success" && Array.isArray(result.data)) {
      setCourses(result.data);
    } else {
      setCourses([]);
    }
  };

  
  // ADMIN → VIEW VIDEOS
 
  const handleViewVideos = async (course_id) => {
    if (!token) {
      alert("Session expired. Please login again.");
      localStorage.clear();
      navigate("/login");
      return;
    }

    setSelectedCourseId(course_id);
    setLoadingVideos(true);

    const result = await getAllVideos();

    if (result.status === "success" && Array.isArray(result.data)) {
      const filtered = result.data.filter(
        (v) => v.course_id === course_id
      );
      setVideos(filtered);
    } else {
      setVideos([]);
    }

    setLoadingVideos(false);
  };

  
  // STUDENT REGISTER
  
  const handleRegisterClick = (course_id, course_name) => {
    navigate("/student/register-to-course", {
      state: { course_id, course_name },
    });
  };

  return (
    <div className="container mt-4">
      <div className="row">
        {courses.map((c) => (
          <div className="col-md-4 mb-4" key={c.course_id}>
            <div className="card h-100 shadow-sm">
              <div className="card-body">
                <h5 className="card-title fw-bold">
                  {c.course_name}
                </h5>

                <p className="card-text">{c.description}</p>

                <p>💰 <b>Fees:</b> ₹{c.fees}</p>
                <p>📅 <b>Start:</b> {c.start_date}</p>
                <p>⏳ <b>End:</b> {c.end_date}</p>

                <div className="mt-3 d-flex gap-2">
                  {/* 🔐 ADMIN */}
                  {userRole === "ADMIN" && token && (
                    <button
                      className="btn btn-primary w-100"
                      onClick={() =>
                        handleViewVideos(c.course_id)
                      }
                    >
                      View Videos
                    </button>
                  )}

                  {/* 👨‍🎓 STUDENT / PUBLIC */}
                  {userRole !== "ADMIN" && (
                    <>
                      <button
                        className="btn btn-success w-50"
                        onClick={() =>
                          handleRegisterClick(
                            c.course_id,
                            c.course_name
                          )
                        }
                      >
                        Register
                      </button>

                      <button
                        className="btn btn-outline-dark w-50"
                        onClick={() => navigate("/login")}
                      >
                        Login
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="card-footer text-muted small text-center">
                {userRole === "ADMIN"
                  ? "Admin: Click to load videos below"
                  : "Login & register to unlock videos"}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* ADMIN VIDEO SECTION */}
      {userRole === "ADMIN" && token && selectedCourseId && (
        <div className="mt-5">
          <h3 className="mb-4">Course Videos</h3>

          {loadingVideos ? (
            <p>Loading videos...</p>
          ) : videos.length === 0 ? (
            <p>No videos available.</p>
          ) : (
            videos.map((v) => (
              <div className="card mb-4 shadow-sm" key={v.video_id}>
                <div className="card-body">
                  <h5 className="card-title">{v.title}</h5>
                  <video
                    width="100%"
                    height="360"
                    controls
                    src={v.video_url}
                  />
                </div>
              </div>
            ))
          )}
        </div>
      )}
    </div>
  );
}
