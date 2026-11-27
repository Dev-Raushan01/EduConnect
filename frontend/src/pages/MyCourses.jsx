
import React, { useEffect, useState } from "react";
import axios from "axios";
import { BookOpen, Clock, User, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./MyCourses.css";

function MyCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/courses/my-courses",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setCourses(response.data.courses);
      } catch (error) {
        console.error("Courses error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="my-courses-page">
      <button
        className="courses-back-btn"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft size={16} />
        Back to Dashboard
      </button>

      <div className="courses-heading">
        <h1>My Courses</h1>
        <p>Explore your enrolled courses and continue learning.</p>
      </div>

      {loading ? (
        <div className="course-empty">Loading courses...</div>
      ) : courses.length === 0 ? (
        <div className="course-empty">
          <BookOpen size={45} />
          <h2>No Courses Enrolled Yet</h2>
          <p>You haven't enrolled in any courses yet.</p>
        </div>
      ) : (
        <div className="courses-grid">
          {courses.map((course) => (
            <div className="course-card" key={course._id}>
              <div className="course-icon">
                <BookOpen size={27} />
              </div>

              <h2>{course.title}</h2>
              <p>{course.description}</p>

              <div className="course-info">
                <User size={16} />
                {course.instructor}
              </div>

              <div className="course-info">
                <Clock size={16} />
                {course.duration}
              </div>

              <span className="course-category">
                {course.category}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default MyCourses;
