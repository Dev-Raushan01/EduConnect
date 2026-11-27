
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageCourses.css";

function ManageCourses() {
  const [courses, setCourses] = useState([]);
  const [editingId, setEditingId] = useState(null);

  const [form, setForm] = useState({
    title: "",
    description: "",
    instructor: "",
    category: "",
    duration: "",
  });

  const token = localStorage.getItem("token");

  const config = {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  };

  const fetchCourses = async () => {
    try {
      const response = await axios.get(
        "http://localhost:5000/api/courses",
        config
      );

      setCourses(response.data.courses || []);
    } catch (error) {
      console.log("Fetch Courses Error:", error);
    }
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editingId) {
        await axios.put(
          `http://localhost:5000/api/admin/courses/${editingId}`,
          form,
          config
        );

        alert("Course updated successfully!");
      } else {
        await axios.post(
          "http://localhost:5000/api/admin/courses",
          form,
          config
        );

        alert("Course added successfully!");
      }

      setForm({
        title: "",
        description: "",
        instructor: "",
        category: "",
        duration: "",
      });

      setEditingId(null);
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || "Something went wrong");
    }
  };

  const handleEdit = (course) => {
    setEditingId(course._id);

    setForm({
      title: course.title || "",
      description: course.description || "",
      instructor: course.instructor || "",
      category: course.category || "",
      duration: course.duration || "",
    });

    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this course?")) {
      return;
    }

    try {
      await axios.delete(
        `http://localhost:5000/api/admin/courses/${id}`,
        config
      );

      alert("Course deleted successfully!");
      fetchCourses();
    } catch (error) {
      alert(error.response?.data?.message || "Delete failed");
    }
  };

  const cancelEdit = () => {
    setEditingId(null);

    setForm({
      title: "",
      description: "",
      instructor: "",
      category: "",
      duration: "",
    });
  };

  return (
    <div className="manage-courses">

      <div className="manage-header">
        <div>
          <h1>Manage Courses</h1>
          <p>Add, update and delete courses from EduConnect.</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="course-form">

        <h2>{editingId ? "Edit Course" : "Add New Course"}</h2>

        {Object.keys(form).map((key) => (
          <div key={key} style={{ marginBottom: "12px" }}>
            {key === "description" ? (
              <textarea
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder="Course Description"
                required
              />
            ) : (
              <input
                name={key}
                value={form[key]}
                onChange={handleChange}
                placeholder={
                  key.charAt(0).toUpperCase() + key.slice(1)
                }
                required
              />
            )}
          </div>
        ))}

        <button type="submit" className="course-btn">
          {editingId ? "Update Course" : "Add Course"}
        </button>

        {editingId && (
          <button
            type="button"
            className="course-btn cancel-btn"
            onClick={cancelEdit}
          >
            Cancel
          </button>
        )}

      </form>

      <div className="course-list-section">
        <h2>All Courses ({courses.length})</h2>

        <div className="course-list">
          {courses.map((course) => (
            <div key={course._id} className="course-item">

              <h3>{course.title}</h3>

              <p>{course.description}</p>

              <p>
                <strong>Instructor:</strong> {course.instructor}
              </p>

              <p>
                <strong>Category:</strong> {course.category}
              </p>

              <p>
                <strong>Duration:</strong> {course.duration}
              </p>

              <div className="course-actions">

                <button
                  className="edit-btn"
                  type="button"
                  onClick={() => handleEdit(course)}
                >
                  Edit
                </button>

                <button
                  className="delete-btn"
                  type="button"
                  onClick={() => handleDelete(course._id)}
                >
                  Delete
                </button>

              </div>

            </div>
          ))}
        </div>
      </div>

    </div>
  );
}

export default ManageCourses;
