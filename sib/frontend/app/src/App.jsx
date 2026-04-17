import { Routes, Route } from "react-router-dom";
import Register from "./pages/Register";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import Home from "./pages/home"
import Login from "./pages/Login"
import AboutUs from "./pages/AboutUs";
import AdminManageVideos from "./pages/AdminManageVideos"
import AdminManageCourse from "./pages/AdminManageCourse";
import MyEnrolledCourses from "./pages/MyEnrolledCourses";
import StudentList from "./pages/Student_list"
import ChangePasswordModal from "./pages/ChangePassword";




function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/student/register-to-course" element={<Register />} />
        <Route path="/about" element={<AboutUs />} />

        <Route path="/login" element={<Login />} />
        <Route path="/videos" element={<AdminManageVideos />} />
        <Route path="/admin/courses" element={<AdminManageCourse />} />
        <Route path= "/student/my_courses_with_videos" element ={<MyEnrolledCourses/>}/>
        <Route path="/student-list" element={<StudentList />} />
        <Route path="/student/change-password" element={<ChangePasswordModal />} />


     
      </Routes>
      <ToastContainer />
    </>
  );
}

export default App;
