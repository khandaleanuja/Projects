


import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function CompleteProfile() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [mobile_no, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [profile_pic, setProfilePic] = useState(null);

  useEffect(() => {
    // Backend se profile fetch karna
    fetch("http://localhost:5000/student/register-to-course/user/profile", {
    //   headers: {
    //     Authorization: `Bearer ${localStorage.getItem("token")}`, // agar JWT auth hai
    //   },
    })
      .then((res) => res.json())
      .then((data) => {
        setName(data.name || "");
        setMobile(data.mobile_no || "");
        setEmail(data.email || "");
        setProfilePic(data.profile_pic || null);
      })
      .catch((err) => console.error(err));
  }, []);

  const handleImage = (e) => {
    const file = e.target.files[0];
    const reader = new FileReader();

    reader.onloadend = () => {
      const base64 = reader.result.split(",")[1];
      setProfilePic(base64);
    };

    if (file) reader.readAsDataURL(file);
  };

  const saveProfile = () => {
    if (!name || !mobile_no) {
      alert("Name and mobile required");
      return;
    }

    fetch("http://localhost:5000/student/register-to-course/user/profile", {
      method: "PUT",
    //   headers: {
    //     "Content-Type": "application/json",
    //     Authorization: `Bearer ${localStorage.getItem("token")}`,
    //   },
      body: JSON.stringify({ name, mobile_no, profile_pic }),
    })
      .then((res) => res.json())
      .then(() => {
        navigate("/");
        window.location.reload();
      })
      .catch((err) => console.error(err));
  };

  return (
    <div className="container w-50 mt-5">
      <h3>Complete Your Profile</h3>

      <input
        className="form-control mb-2"
        placeholder="Full Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Mobile Number"
        value={mobile_no}
        onChange={(e) => setMobile(e.target.value)}
      />

      <input
        className="form-control mb-2"
        placeholder="Email"
        value={email}
        disabled
      />

      <input
        className="form-control mb-3"
        type="file"
        accept="image/*"
        onChange={handleImage}
      />

      <button className="btn btn-success" onClick={saveProfile}>
        Save Profile
      </button>
    </div>
  );
}

export default CompleteProfile;
