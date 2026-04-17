

import React, { useState } from 'react'
import { useNavigate,useLocation } from 'react-router-dom'
import { registerUser } from '../services/userService'
import { toast } from 'react-toastify'
import "./Register.css"

import CourseCard from "../components/CourseCards"


function Register() {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [mobile_no, setMobile] = useState('')
  const navigate = useNavigate()
  const location = useLocation()

  const { course_id, course_name } = location.state || {}; 
  const COURSE_NAME = course_name || "Unknown Course";
  const courseId = course_id;



      const signup = async () => {
      if (!courseId) {
        toast.error("Course not selected. Please register from course list.");
        return;
      }

      if (name === '') toast.warn('name must be entered');
      else if (email === '') toast.warn('email must be entered');
      else if (mobile_no === '') toast.warn('mobile must be entered');
      else {
        const result = await registerUser(name, email, mobile_no, courseId);
        if (result.status === 'success') {
          toast.success('user registered successfully');
          navigate('/login');
        } else {
          toast.error(result.error);
        }
      }
    };


  //   if (result.status === 'success') {
  //     toast.success('Registered successfully')
  //     navigate('/login')   // redirect to login
  //   } else {
  //     toast.error(result.error || 'Registration failed')
  //   }
  // }

    const closePage = () => {
    navigate("/") //closes page (go back)
  }


  return (
    <div className="register-page">
    <div className="modal fade show d-block" tabIndex="-1">
      <div className="modal-dialog">
        <div className="modal-content">

          {/* Header */}
          <div className="modal-header">
            <h5 className="modal-title">Register for {COURSE_NAME}</h5>
            {/* <button type="button" className="btn-close" onClick={onClose}></button> */}
          </div>

          {/* Body */}
          <div className="modal-body">

            <div className="mb-3">
              <label className="form-label">Name</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter name"
                onChange={e => setName(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                onChange={e => setEmail(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Mobile Number</label>
              <input
                type="tel"
                className="form-control"
                placeholder="Enter mobile number"
                onChange={e => setMobile(e.target.value)}
              />
            </div>

            <div className="mb-3">
              <label className="form-label">Course</label>
              <input
                type="text"
                className="form-control"
                value={COURSE_NAME}
                disabled
              />
            </div>

            <div className="alert alert-info">
              After registration, a user will be created with this email and
              default password <b>sunbeam</b>. The student can change the
              password later.
            </div>

          </div>

          {/* Footer */}
          <div className="modal-footer">
            <button className="btn btn-secondary" onClick={closePage}>
                Close
            </button>
            <button className="btn btn-primary" onClick={signup}>
              Register
            </button>
          </div>

        </div>
      </div>
    </div>
    </div>
  )
}

export default Register

