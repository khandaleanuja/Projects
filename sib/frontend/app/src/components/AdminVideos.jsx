// import { useEffect, useState } from "react"
// import { getCourses } from "../services/courseService"
// import { getVideos, addVideo, deleteVideo, updateVideo } from "../services/videoService";
// import PageWrapper from "../components/PageWrapper"


// const AdminVideos = () => {
//   const [videos, setVideos] = useState([])
//   const [courses, setCourses] = useState([])
//   const [selectedCourse, setSelectedCourse] = useState("all");
//   const [editingVideoId, setEditingVideoId] = useState(null);



//   const [form, setForm] = useState({
//     video_id: "",
//     course_id: "",
//     title: "",
//     youtube_url: "",
//     description: ""
//   })

//   useEffect(() => {
//     loadVideos()
//     loadCourses()
//   }, [])




//   // ================= LOAD VIDEOS =================
//   const loadVideos = async () => {
//     try {
//       const res = await getVideos()
//       console.log("VIDEOS ", res.data)

//       setVideos(res.data?.data || [])
//     } catch (err) {
//       console.error("Load videos error", err)
//       setVideos([])
//     }
//   }

//   // ================= LOAD COURSES =================
// const loadCourses = async () => {
//   try {
//     const res = await getCourses();
//     console.log("COURSES ", res.data);

//     // res.data = { error: null, data: [...] } from createResult()
//     setCourses(res.data?.data || []);
//   } catch (err) {
//     console.error("Load courses error", err);
//     setCourses([]);
//   }
// };


// const handleAdd = async () => {
//   if (!form.course_id || !form.title || !form.youtube_url || !form.description) {
//     alert("All fields except Video ID are required");
//     return;
//   }

//   const payload = {
//     course_id: form.course_id,
//     title: form.title,
//     youtube_url: form.youtube_url,
//     description: form.description
//   };

//   try {
//     if (editingVideoId) {
//       await updateVideo(editingVideoId, payload);
//       alert("Video updated successfully");
//     } else {
//       await addVideo(payload);
//       alert("Video added successfully");
//     }

//     // ✅ reset ONLY after success
//     setEditingVideoId(null);
//     setForm({
//       video_id: "",
//       course_id: "",
//       title: "",
//       youtube_url: "",
//       description: ""
//     });

//     loadVideos();

//   } catch (err) {
//     console.error(err);
//     alert("Operation failed");
//   }
// };


//   const handleDelete = async (video_id) => {
//   if (!window.confirm("Are you sure?")) return;

//   await deleteVideo(video_id); // <- corrected
//   loadVideos();
// };

// const handleEdit = (video) => {
//   setEditingVideoId(video.video_id);   // track editing id

//   setForm({
//     video_id: video.video_id,
//     course_id: video.course_id,
//     title: video.title,
//     youtube_url: video.youtube_url,
//     description: video.description
//   });
// };


// const filteredVideos =
//   selectedCourse === "all"
//     ? videos
//     : videos.filter(
//         v => String(v.course_id) === String(selectedCourse)
//       );



//   return (
//     <PageWrapper>
//       <div className="container-fluid px-4 mt-3">
//         <h4 className="text-info mb-1">Admin – Manage Videos</h4>
//         <p className="text-muted">
//           Attach videos to courses and maintain content library
//         </p>

//         <div className="row">
//           {/* ================= LEFT TABLE ================= */}
//           <div className="col-md-8">
//             <div className="card shadow-sm">
//               <div className="card-body">

//                 <div className="d-flex justify-content-between align-items-center mb-3">
//                   <h5 className="mb-0">Videos</h5>
//                   <select
//                     className="form-select w-25"
//                     value={selectedCourse}
//                     onChange={(e) => setSelectedCourse(e.target.value)}
//                   >
//                     <option value="all">All courses</option>

//                     {courses.map(c => (
//                       <option key={c.course_id} value={c.course_id}>
//                         {c.course_name}
//                       </option>
//                     ))}
//                   </select>


//                 </div>

//                 <table className="table table-bordered align-middle">
//                   <thead className="table-light">
//                     <tr>
//                       <th>ID</th>
//                       <th>Course</th>
//                       <th>Title</th>
//                       <th>Link</th>
//                       <th>Actions</th>
//                     </tr>
//                   </thead>

//                   <tbody>
//                     {videos.length === 0 && (
//                       <tr>
//                         <td colSpan="5" className="text-center">
//                           No videos found
//                         </td>
//                       </tr>
//                     )}

//                     {/* {videos.map(v => ( */}
//                     {filteredVideos.map(v => (

//                       <tr key={v.video_id}>
//                         <td>{v.video_id}</td>
//                         <td>{v.course_id || v.course_name}</td>
//                         <td>{v.title}</td>
//                         <td>
//                           <a
//                             href={v.youtube_url}
//                             target="_blank"
//                             rel="noreferrer"
//                           >
//                             View
//                           </a>
//                         </td>
                      
//                         <td>
//                           <div className="btn-group" role="group">
//                             <button
//                               className="btn btn-sm btn-outline-info"
//                               onClick={() => handleEdit(v)}
//                             >
//                               Edit
//                             </button>

//                             <button
//                               className="btn btn-sm btn-outline-danger"
//                               onClick={() => handleDelete(v.video_id)}
//                             >
//                               Delete
//                             </button>
//                           </div>
//                         </td>

                        
//                       </tr>
//                     ))}
//                   </tbody>
//                 </table>

//               </div>
//             </div>
//           </div>

//           {/* ================= RIGHT FORM ================= */}
//           <div className="col-md-4">
//             <div className="card shadow-sm">
//               <div className="card-header bg-white fw-semibold">
//                 Add New Video
//               </div>

//               <div className="card-body">
//                 <div className="mb-3">
//                   <label className="form-label">Video ID (optional)</label>
//                   <input
//                     className="form-control"
//                     placeholder="Auto-generated if left blank"
//                     value={form.video_id}
//                     onChange={e =>
//                       setForm({ ...form, video_id: e.target.value })
//                     }
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label">Course</label>
//                 <select
//                   className="form-select"
//                   value={form.course_id}
//                   onChange={e =>
//                     setForm({ ...form, course_id: e.target.value })
//                   }
//                 >
//                   <option value="">Select course</option>

//                   {courses.map(c => (
//                     <option key={c.course_id} value={c.course_id}>
//                       {c.course_name}
//                     </option>
//                   ))}
//                 </select>

//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label">Title</label>
//                   <input
//                     className="form-control"
//                     value={form.title}
//                     onChange={e =>
//                       setForm({ ...form, title: e.target.value })
//                     }
//                   />
//                 </div>

//                 <div className="mb-3">
//                   <label className="form-label">YouTube URL</label>
//                   <input
//                     className="form-control"
//                     value={form.youtube_url} // <- correct state
//                       onChange={e =>
//                     setForm({ ...form, youtube_url: e.target.value }) // <- correct
//                     }
//                   />

//                 </div>

//                 <div className="mb-4">
//                   <label className="form-label">Description</label>
//                   <textarea
//                     className="form-control"
//                     rows="3"
//                     value={form.description}
//                     onChange={e =>
//                       setForm({ ...form, description: e.target.value })
//                     }
//                   />
//                 </div>
//                 <button
//                   className="btn btn-info w-100 text-white"
//                   onClick={handleAdd}
//                 >
//                   {editingVideoId ? "Update Video" : "Add Video"}
//                 </button>

//               </div>
//             </div>
//           </div>

//         </div>
//       </div>
//     </PageWrapper>
//   )
// }

// export default AdminVideos













import { useEffect, useState } from "react"
import { getCourses } from "../services/courseService"
import { getVideos, addVideo, deleteVideo, updateVideo } from "../services/videoService"
import "../styles/videos.css"
import Navbar from "./Navbar"

const AdminVideos = () => {
  const [videos, setVideos] = useState([])
  const [courses, setCourses] = useState([])
  const [selectedCourse, setSelectedCourse] = useState("all")
  const [editingVideoId, setEditingVideoId] = useState(null)

  const [form, setForm] = useState({
    video_id: "",
    course_id: "",
    title: "",
    youtube_url: "",
    description: ""
  })

  useEffect(() => {
    loadVideos()
    loadCourses()
  }, [])

  const loadVideos = async () => {
    try {
      const res = await getVideos()
      setVideos(res.data?.data || [])
    } catch {
      setVideos([])
    }
  }

  const loadCourses = async () => {
    try {
      const res = await getCourses()
      setCourses(res.data?.data || [])
    } catch {
      setCourses([])
    }
  }

  const handleAdd = async () => {
    if (!form.course_id || !form.title || !form.youtube_url || !form.description) {
      alert("All fields except Video ID are required")
      return
    }

    const payload = {
      course_id: form.course_id,
      title: form.title,
      youtube_url: form.youtube_url,
      description: form.description
    }

    if (editingVideoId) {
      await updateVideo(editingVideoId, payload)
      alert("Video updated successfully")
    } else {
      await addVideo(payload)
      alert("Video added successfully")
    }

    setEditingVideoId(null)
    setForm({
      video_id: "",
      course_id: "",
      title: "",
      youtube_url: "",
      description: ""
    })

    loadVideos()
  }

  const handleDelete = async (video_id) => {
    if (!window.confirm("Are you sure?")) return
    await deleteVideo(video_id)
    loadVideos()
  }

  const handleEdit = (video) => {
    setEditingVideoId(video.video_id)
    setForm(video)
  }

  const filteredVideos =
    selectedCourse === "all"
      ? videos
      : videos.filter(v => String(v.course_id) === String(selectedCourse))

  return (
    <div>
      {/* <Navbar /> */}

    <div className="page-dark">
      <div className="container-fluid px-4 py-4">

        {/* ===== PAGE TITLE ===== */}
        <h3 className="theme-title text-center mb-4">
          Admin – Manage Videos
        </h3>

        <div className="row">

          {/* ===== LEFT TABLE CARD ===== */}
          <div className="col-md-8">
            {/* <div className="theme-card mb-4"> */}
            <div className="card shadow-sm theme-card videos-table-card mb-4">

              <div className="d-flex justify-content-between align-items-center mb-3">
                <h5 className="theme-label mb-0">Videos</h5>

                <select
                  className="form-select w-25"
                  value={selectedCourse}
                  onChange={(e) => setSelectedCourse(e.target.value)}
                >
                  <option value="all">All courses</option>
                  {courses.map(c => (
                    <option key={c.course_id} value={c.course_id}>
                      {c.course_name}
                    </option>
                  ))}
                </select>
              </div>

              <table className="table table-bordered theme-table align-middle">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Course</th>
                    <th>Title</th>
                    <th>Link</th>
                    <th>Actions</th>
                  </tr>
                </thead>

                <tbody>
                  {filteredVideos.length === 0 && (
                    <tr>
                      <td colSpan="5" className="text-center">
                        No videos found
                      </td>
                    </tr>
                  )}

                  {filteredVideos.map(v => (
                    <tr key={v.video_id}>
                      <td>{v.video_id}</td>
                      <td>{v.course_id}</td>
                      <td>{v.title}</td>
                      <td>
                        <a href={v.youtube_url} target="_blank" rel="noreferrer">
                          View
                        </a>
                      </td>
                      <td>
                        <div className="btn-group">
                          <button
                            className="btn btn-sm btn-edit"
                            onClick={() => handleEdit(v)}
                          >
                            Edit
                          </button>
                          <button
                            className="btn btn-sm btn-delete"
                            onClick={() => handleDelete(v.video_id)}
                          >
                            Delete
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>

            </div>
          </div>

          {/* ===== RIGHT FORM CARD ===== */}
          <div className="col-md-4">
            <div className="theme-card">

              <h5 className="theme-label mb-3">
                {editingVideoId ? "Update Video" : "Add New Video"}
              </h5>

              <label className="form-label video-label" style={{ color: "#ffffff" }}>Video ID (optional)</label>
              <input
                className="form-control mb-3"
                value={form.video_id}
                onChange={e => setForm({ ...form, video_id: e.target.value })}
              />

              <label className="form-label course-label" style={{ color: "#ffffff" }}>Course</label>
              <select
                className="form-select mb-3"
                value={form.course_id}
                onChange={e => setForm({ ...form, course_id: e.target.value })}
              >
                <option value="">Select course</option>
                {courses.map(c => (
                  <option key={c.course_id} value={c.course_id}>
                    {c.course_name}
                  </option>
                ))}
              </select>

              <label className="form-label title-label" style={{ color: "#ffffff" }}>Title</label>
              <input
                className="form-control mb-3"
                value={form.title}
                onChange={e => setForm({ ...form, title: e.target.value })}
              />

              <label className="form-label url-label" style={{ color: "#ffffff" }}>YouTube URL</label>
              <input
                className="form-control mb-3"
                value={form.youtube_url}
                onChange={e => setForm({ ...form, youtube_url: e.target.value })}
              />

              <label className="form-label desc-label" style={{ color: "#ffffff" }}>Description</label>
              <textarea
                className="form-control mb-4"
                rows="3"
                value={form.description}
                onChange={e => setForm({ ...form, description: e.target.value })}
              />

              <button className="btn btn-theme w-100" onClick={handleAdd}>
                {editingVideoId ? "Update Video" : "Add Video"}
              </button>

            </div>
          </div>

        </div>
      </div>
    </div>

  </div>
  )
}

export default AdminVideos


