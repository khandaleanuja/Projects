




import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  const navigate = useNavigate();

  const token = localStorage.getItem("token");
  const role = localStorage.getItem("role");
  const storedEmail = localStorage.getItem("email");

  const [showProfile, setShowProfile] = useState(false);
  const [user, setUser] = useState(null);

  // ==========================
  // FETCH PROFILE (STUDENT)
  // ==========================
  useEffect(() => {
    if (!token || role !== "student") return;

    fetch("http://localhost:5000/student/profile", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    })
      .then(res => res.json())
      .then(result => {
        if (result.data) {
          setUser(result.data);
        }
      })
      .catch(err => console.error(err));
  }, []);

  // ==========================
  // PROFILE PIC UPLOAD
  // ==========================
  const handleImageUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64Image = reader.result.split(",")[1];

      fetch("http://localhost:5000/student/upload_profile_pic", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ profile_pic: base64Image }),
      })
        .then(res => res.json())
        .then(() => {
          // UI update without refresh
          setUser(prev => ({ ...prev, profile_pic: base64Image }));
        })
        .catch(err => console.error(err));
    };

    reader.readAsDataURL(file);
  };

  const logout = () => {
    localStorage.clear();
    navigate("/");
    window.location.reload();
  };

  return (
    <header className="navbar">
      <div className="logo">Sunbeam Online Course Portal</div>

      {/* ================= NAV LINKS ================= */}
      <nav className="nav-links">
        <Link id="link" to="/">Home</Link>
        <Link id="link" to="/about">About Sunbeam</Link>

        {token && role === "student" && (
          <Link id="link" to="/student/my_courses_with_videos">
            Courses
          </Link>
        )}

        {token && role === "admin" && (
          <div className="dropdown">
            <span className="dropbtn">Admin ▾</span>
            <div className="dropdown-content">
              <Link to="/admin/courses">Manage Courses</Link>
              <Link to="/videos">Manage Videos</Link>
              <Link to="/student-list">Student List</Link>
            </div>
          </div>
        )}
      </nav>

      {/* ================= RIGHT SECTION ================= */}
      <div className="right-section">
        {token && (
          <span className="user-email">
            {role} — {role === "student" ? user?.email : storedEmail}
          </span>
        )}

        {/* STUDENT PROFILE */}
        {token && role === "student" && (
          <div className="profile-wrapper">
            <span
              className="profile-trigger"
              onClick={() => setShowProfile(!showProfile)}
            >
              Student ▾
            </span>

            {showProfile && user && (
              <div className="profile-popup">
                
                {/* PROFILE PIC WITH UPLOAD */}
                <label className="profile-pic-wrapper">
                  <img
                    src={
                      user.profile_pic
                        ? `data:image/png;base64,${user.profile_pic}`
                        : "https://i.pravatar.cc/100"
                    }
                    className="profile-pic"
                    alt="profile"
                  />
                  <input
                    type="file"
                    accept="image/*"
                    hidden
                    onChange={handleImageUpload}
                  />
                  <small className="change-photo-text">Change Photo</small>
                </label>

                <h4>{user.name}</h4>
                <p>{user.email}</p>
                <p>📞 {user.mobile_no}</p>

                <button
                  className="change-password-btn"
                  onClick={() => navigate("/student/change-password")}
                >
                  Change Password
                </button>
              </div>
            )}
          </div>
        )}

        {/* LOGOUT */}
        {token ? (
          <button className="login-btn" onClick={logout}>
            Logout
          </button>
        ) : (
          <Link to="/login" className="login-btn">
            Login
          </Link>
        )}
      </div>
    </header>
  );
}

export default Navbar;