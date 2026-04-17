import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loginUser } from '../services/userService'
import { toast } from 'react-toastify'
import "../styles/videos.css";
import Navbar from '../components/Navbar';


function Login() {

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const navigate = useNavigate()

  const signin = async (event) => {
    event.preventDefault()

    if (email === '') {
      toast.warn('Email must be entered')
      return
    }

    if (password === '') {
      toast.warn('Password must be entered')
      return
    }

    try {
      const result = await loginUser(email, password)
      console.log("LOGIN RESPONSE 👉", result)

      // ✅ CORRECT SUCCESS CHECK
      if (result?.data?.token) {

        // ✅ STORE TOKEN (THIS FIXES EVERYTHING)
        localStorage.setItem("token", result.data.token)
        localStorage.setItem("email", result.data.email)
        localStorage.setItem("role", result.data.role)

        toast.success("Login Successful")
        navigate("/")   // go directly to home page
      }
      else {
        toast.error("Invalid email or password")
      }
    }
    catch (error) {
      toast.error("Invalid email or password")
      console.error(error)
    }
  }

  // return (
  //   <div className='container w-50'>
  //     <div className="mt-3 mb-3">
  //       <label className="form-label">Email</label>
  //       <input
  //         type="email"
  //         className="form-control"
  //         placeholder="Enter email"
  //         onChange={(e) => setEmail(e.target.value)}
  //       />
  //     </div>

  //     <div className="mb-3">
  //       <label className="form-label">Password</label>
  //       <input
  //         type="password"
  //         className="form-control"
  //         placeholder="Enter password"
  //         onChange={(e) => setPassword(e.target.value)}
  //       />
  //     </div>

  //     <div className="mb-3">
  //       <button className="btn btn-success" onClick={signin}>
  //         Sign In
  //       </button>
  //     </div>

  //     <div>
  //       Don't have an account? First Register to your willing course <Link to="/">Click Here</Link>
  //     </div>
  //   </div>
  // )


  return (
    <div>

    <Navbar />

    <div className="page-dark d-flex justify-content-center align-items-center">
    <div className="theme-card" style={{ width: "420px" }}>

      <h3 className="theme-title text-center mb-4">Login</h3>

      <label className="form-label theme-label" style={{ color: "white" }}>Email</label>
      <input
        type="email"
        className="form-control mb-3"
        placeholder="Enter email"
        onChange={(e) => setEmail(e.target.value)}
      />

      <label className="form-label theme-label"style={{ color: "white" }}>Password</label>
      <input
        type="password"
        className="form-control mb-3"
        placeholder="Enter password"
        onChange={(e) => setPassword(e.target.value)}
      />

      <button className="btn btn-theme w-100" onClick={signin}>
        Sign In
      </button>

      <div className="text-center mt-3" style={{ color: "white" }}>
        Don't have an account? <Link to="/">Register</Link>
      </div>

    </div>
  </div>

  </div>
)

}

export default Login
