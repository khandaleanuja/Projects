import Navbar from "../components/Navbar"
import "../pages/Student_list.css";
import { useEffect, useState } from "react";
import { getAllCourses, getEnrolledStudents } from "../services/userService";



function StudentList() {

  // States
  const [courses, setCourses] = useState([]);
  const [filteredStudents, setFilteredStudents] = useState([]);
  const [selectedCourse, setSelectedCourse] = useState("All");
  const [searchText, setSearchText] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

  // Load Students
  useEffect(() => {
    console.log("Students loaded")
    loadStudents()
  }, [])

  const loadStudents = async () => {
    const token = localStorage.getItem("token")
    console.log("Admin token:", token)

    if (!token) {
    console.error("No token found")
    return
  }

    const result = await getEnrolledStudents(token, "All")
    console.log("Students API:", result)
    if (result.status === "success") {
      setFilteredStudents(result.data);
    }
  }

  // Load Courses
  useEffect(() => {
    loadCourses();
  }, []);

  const loadCourses = async () => {
    const result = await getAllCourses();
    console.log("Courses API:", result);

    if (result.status === "success") {
      setCourses(result.data);
    }
  };

  // Course filter
  const handleCourseChange = async (courseId) => {
  setSelectedCourse(courseId);

  const token = localStorage.getItem("token");
  if (!token) return;

  const result = await getEnrolledStudents(token, courseId);

  if (result.status === "success") {
    setFilteredStudents(result.data); 
  }
  };

  // Search filter
  const searchedStudents = filteredStudents.filter((s) => {
    const text = searchText.toLowerCase();

    return (
      s.name?.toLowerCase().includes(text) ||
      s.email?.toLowerCase().includes(text) ||
      String(s.mobile_no).includes(text)
    );
  });


  // Sort by reg_no
  const sortedStudents = [...searchedStudents].sort((a, b) =>
  sortOrder === "asc"
    ? Number(a.reg_no) - Number(b.reg_no)
    : Number(b.reg_no) - Number(a.reg_no)
);


  return (
    <div>
    <Navbar />

    <div className="student-page">
      {/* HERO HEADER */}
      <div className="student-hero">
        <h1>Student Enrollment Management</h1>
        <p>Monitor, search, and manage all student enrollments across Sunbeam courses</p>
      </div>

      {/* CONTENT CARD */}
      <div className="container student-container">
        <div className="card student-card shadow">
          <div className="card-body">

            {/* FILTER ROW */}
            <div className="row mb-4">
              <div className="col-md-4">
                <label className="form-label">Course</label>
                {/* Course filter */}
                <select
                  className="form-select"
                  value={selectedCourse}
                  onChange={(e) => handleCourseChange(e.target.value)}
                >
                  <option value="All">All Courses</option>

                  {courses.map((course) => (
                    <option
                      key={course.course_id}
                      value={course.course_id}
                    >
                      {course.course_name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Search filter */}
              <div className="col-md-4">
                  <label className="form-label">Search</label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Search by name, email or mobile"
                    value={searchText}
                    onChange={(e) => setSearchText(e.target.value)}
                  />
                </div>

              {/* Sort by reg_no */}
              <div className="col-md-4">
                <label className="form-label">Sort By</label>
                <select
                  className="form-select"
                  value={sortOrder}
                  onChange={(e) => setSortOrder(e.target.value)}
                >
                  <option value="asc">Reg. No (Ascending)</option>
                  <option value="desc">Reg. No (Descending)</option>
                </select>
              </div>
            </div>

            {/* TABLE */}
            <div className="table-responsive">
                <table className="table table-hover align-middle">
                  <thead className="table-dark">
                    <tr>
                      <th>Name</th>
                      <th>Email</th>
                      <th>Mobile</th>
                      <th>Course</th>
                      <th>Reg. No</th>
                    </tr>
                  </thead>

                  <tbody>
                      {/* {filteredStudents.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No students data
                            </td>
                          </tr>
                        ) : (
                          filteredStudents.map((s, index) => (
                            <tr key={`${s.reg_no}-${index}`}>
                              <td>{s.name}</td>
                              <td>{s.email}</td>
                              <td>{s.mobile_no}</td>
                              <td>{s.course_name}</td>
                              <td>{s.reg_no}</td>
                            </tr>
                          ))
                        )} */}

                        {/* {searchedStudents.length === 0 ? (
                      <tr>
                        <td colSpan="5" className="text-center">
                          No students data
                        </td>
                      </tr>
                    ) : (
                      searchedStudents.map((s, index) => (
                        <tr key={`${s.reg_no}-${index}`}>
                          <td>{s.name}</td>
                          <td>{s.email}</td>
                          <td>{s.mobile_no}</td>
                          <td>{s.course_name}</td>
                          <td>{s.reg_no}</td>
                        </tr>
                      ))
                    )} */}

                      {sortedStudents.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="text-center">
                              No students data
                            </td>
                          </tr>
                        ) : (
                          sortedStudents.map((s, index) => (
                            <tr key={`${s.reg_no}-${index}`}>
                              <td>{s.name}</td>
                              <td>{s.email}</td>
                              <td>{s.mobile_no}</td>
                              <td>{s.course_name}</td>
                              <td>{s.reg_no}</td>
                            </tr>
                          ))
                        )}
                    </tbody>
                </table>

              </div>

          </div>
        </div>
      </div>
    </div>

    </div>
  );
}
export default StudentList