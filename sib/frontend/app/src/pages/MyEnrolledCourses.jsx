


import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyEnrolledCourses.css";
import Navbar from "../components/Navbar";

/* ================= SAFE DATE HELPERS ================= */

const toDateOnly = (dateStr) => {
  if (!dateStr) return null;
  const d = new Date(dateStr);
  if (isNaN(d)) return null;
  return new Date(d.getFullYear(), d.getMonth(), d.getDate());
};

const isVideoAccessible = (course) => {
  const today = toDateOnly(new Date());

  const startDate = toDateOnly(course.start_date);
  const endDate = toDateOnly(course.end_date);

  if (!startDate || !endDate) {
    return { allowed: false, reason: "Course dates missing" };
  }

  // expiry = end date + expire days
  const expiryDate = new Date(endDate);
  expiryDate.setDate(
    expiryDate.getDate() + Number(course.video_expire_days || 0)
  );

  if (today < startDate) {
    return {
      allowed: false,
      reason: `Videos available from ${startDate.toDateString()}`
    };
  }

  if (today > expiryDate) {
    return {
      allowed: false,
      reason: "Video access expired"
    };
  }

  return { allowed: true };
};

/* ===================================================== */

const MyEnrolledCourses = () => {
  const [courses, setCourses] = useState([]);
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");
      const res = await axios.get(
        "http://127.0.0.1:5000/student/my_courses_with_videos",
        { headers: { Authorization: `Bearer ${token}` } }
      );

      const grouped = {};
      (res.data.data || []).forEach((row) => {
        if (!grouped[row.course_id]) {
          grouped[row.course_id] = {
            course_id: row.course_id,
            course_name: row.course_name,
            description: row.description,
            fees: row.fees,
            start_date: row.start_date,
            end_date: row.end_date,
            video_expire_days: row.video_expire_days,
            videos: [],
          };
        }

        if (row.video_id) {
          grouped[row.course_id].videos.push({
            video_id: row.video_id,
            title: row.title,
            youtube_url: row.youtube_url,
          });
        }
      });

      setCourses(Object.values(grouped));
    } catch (e) {
      console.error(e);
    } finally {
      setLoading(false);
    }
  };

  const toggleVideos = (course) => {
    const access = isVideoAccessible(course);
    if (!access.allowed) {
      alert(access.reason);
      return;
    }

    setExpandedCourse(
      expandedCourse === course.course_id ? null : course.course_id
    );
  };

  if (loading) {
    return <h3 className="text-center mt-5">Loading...</h3>;
  }

  return (
    <div>

      <Navbar/>
    <div className="container courses-page">
      <h2 className="title text-center">My Enrolled Courses</h2>

      <div className="row">
        {courses.map((course) => {
          const access = isVideoAccessible(course);

          return (
            <div key={course.course_id} className="col-lg-4 col-md-6 mb-4">
              <div className="card h-100 shadow course-card">
                <div className="card-body">
                  <h5 className="fw-bold text-info">
                    {course.course_name}
                  </h5>

                  <p>{course.description}</p>
                  <p><b>Start:</b> {course.start_date}</p>
                  <p><b>End:</b> {course.end_date}</p>

                  <button
                    className="primary-btn"
                    disabled={!access.allowed}
                    onClick={() => toggleVideos(course)}
                  >
                    {expandedCourse === course.course_id
                      ? "Hide Videos"
                      : "View Videos"}
                  </button>

                  {expandedCourse === course.course_id && (
                    <div className="videos mt-3">
                      {course.videos.map((v, i) => (
                        <div key={v.video_id} className="video-item">
                          <span>{i + 1}. {v.title}</span>

                          {access.allowed ? (
                            <a
                              href={v.youtube_url}
                              target="_blank"
                              rel="noreferrer"
                              className="play-btn"
                            >
                              ▶ Play
                            </a>
                          ) : (
                            <span className="play-btn text-muted">
                              🔒 Locked
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                <div className="card-footer text-center small text-muted">
                  You are enrolled in this course
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
    </div>
  );
};

export default MyEnrolledCourses;