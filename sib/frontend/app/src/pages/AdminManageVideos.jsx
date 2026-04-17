import Navbar from "../components/Navbar"
import AdminVideos from "../components/AdminVideos"
import "../styles/videos.css";


function AdminManageVideos() {
  return (
    <>
      <Navbar />
      <div className="container-fluid mt-4">
        <AdminVideos />
      </div>
    </>
  )
}

export default AdminManageVideos
