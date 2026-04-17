
import Navbar from "../components/Navbar";
import { useEffect, useState } from "react";
import {
  getAllCourses,
  addCourse,
  updateCourse,
  deleteCourse,
} from "../services/adminCourses";
import { toast } from "react-toastify";
import "./AdminManageCourse.css";

/* ✅ DATE FORMAT FIX FUNCTION */
const formatDateForInput = (dateStr) => {
  if (!dateStr) return "";
  const d = new Date(dateStr);
  return d.toISOString().split("T")[0]; // YYYY-MM-DD
};

function AdminManageCourse() {
  const [courses, setCourses] = useState([]);
  const [editId, setEditId] = useState(null);

  const [form, setForm] = useState({
    name: "",
    description: "",
    fees: "",
    start_date: "",
    end_date: "",
    video_expire_days: "",
  });

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    const res = await getAllCourses();
    if (res?.status === "success") setCourses(res.data);
    else setCourses([]);
  };

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSaveCourse = async () => {
    if (!form.name || !form.description) {
      toast.warn("Course name & description required");
      return;
    }

    const payload = {
      course_name: form.name,
      description: form.description,
      fees: form.fees ? Number(form.fees) : null,
      start_date: form.start_date || null,
      end_date: form.end_date || null,
      video_expire_days: form.video_expire_days
        ? Number(form.video_expire_days)
        : null,
    };

    const res =
      editId !== null
        ? await updateCourse(editId, payload)
        : await addCourse(payload);

    if (res?.status === "success") {
      toast.success(editId ? "Course updated" : "Course added");
      resetForm();
      fetchCourses();
    } else toast.error(res?.message || "Operation failed");
  };

  /* ✅ EDIT FIX – DATE PROBLEM SOLVED HERE */
  const handleEdit = (course) => {
    setEditId(course.course_id);
    setForm({
      name: course.course_name,
      description: course.description,
      fees: course.fees ?? "",
      start_date: formatDateForInput(course.start_date),
      end_date: formatDateForInput(course.end_date),
      video_expire_days: course.video_expire_days ?? "",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this course?")) return;
    const res = await deleteCourse(id);
    if (res?.status === "success") {
      toast.success("Course deleted");
      fetchCourses();
    } else toast.error("Delete failed");
  };

  const resetForm = () => {
    setEditId(null);
    setForm({
      name: "",
      description: "",
      fees: "",
      start_date: "",
      end_date: "",
      video_expire_days: "",
    });
  };

  return (
    <div className="admin-course-page">
      <Navbar />

      {/* Header */}
      <div className="admin-hero">
        <h1>Manage Courses</h1>
        <p>Add, update and manage Sunbeam courses</p>
      </div>

      <div className="container my-5">
        <div className="row">
          {/* TABLE */}
          <div className="col-md-7">
            <div className="admin-card">
              <h5>📚 Course List</h5>

              <table className="table admin-table mt-3">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Course</th>
                    <th>Fees</th>
                    <th>Dates</th>
                    <th>Expire</th>
                    <th>Action</th>
                  </tr>
                </thead>
                <tbody>
                  {courses.length ? (
                    courses.map((c) => (
                      <tr key={c.course_id}>
                        <td>{c.course_id}</td>
                        <td>
                          <b>{c.course_name}</b>
                          <br />
                          <small>{c.description}</small>
                        </td>
                        <td>₹{c.fees ?? "-"}</td>
                        <td>
                          {c.start_date || "-"}
                          <br />
                          {c.end_date || "-"}
                        </td>
                        <td>{c.video_expire_days ?? "-"}</td>
                        <td>
                          <button
                            className="btn btn-sm btn-primary me-2"
                            onClick={() => handleEdit(c)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-danger"
                            onClick={() => handleDelete(c.course_id)}
                          >
                            Delete
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center">
                        No courses found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

          {/* FORM */}
          <div className="col-md-5">
            <div className="admin-card">
              <h5>{editId ? "✏️ Edit Course" : "➕ Add Course"}</h5>

              <input
                className="form-control mb-2"
                name="name"
                placeholder="Course Name"
                value={form.name}
                onChange={handleChange}
              />

              <textarea
                className="form-control mb-2"
                name="description"
                placeholder="Description"
                value={form.description}
                onChange={handleChange}
              />

              <input
                type="number"
                className="form-control mb-2"
                name="fees"
                placeholder="Fees"
                value={form.fees}
                onChange={handleChange}
              />

              <input
                type="date"
                className="form-control mb-2"
                name="start_date"
                value={form.start_date}
                onChange={handleChange}
              />

              <input
                type="date"
                className="form-control mb-2"
                name="end_date"
                value={form.end_date}
                onChange={handleChange}
              />

              <input
                type="number"
                className="form-control mb-3"
                name="video_expire_days"
                placeholder="Video Expire Days"
                value={form.video_expire_days}
                onChange={handleChange}
              />

              <button
                className="btn btn-info w-100"
                onClick={handleSaveCourse}
              >
                {editId ? "Update Course" : "Add Course"}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminManageCourse;
