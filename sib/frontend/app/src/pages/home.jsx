import Navbar from "../components/Navbar"
import CourseCard from "../components/CourseCards"
import "./home.css"

import React from 'react'



function Home() {

  return (
    <div>
        <Navbar />

        <div className="hero-section">
          <div className="hero-content text-center">

            <h5 className="fw-bold hero-title">
              Learn, Grow and Succeed with <b>Sunbeam</b>
            </h5>

            <p className="hero-subtitle">
              Industry-oriented courses with expert mentors and high-quality video lectures.
            </p>

          </div>
        </div>

      
        <div className="courses-section">
          <div className="courses-header">
            <h2>Available Courses</h2>
          </div>
        
          <div className="row courses-container">
            <CourseCard />
          </div>
        </div>
          
    </div>
  )
}

export default Home
