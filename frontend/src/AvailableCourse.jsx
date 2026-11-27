
import React, { useEffect, useState } from "react";
import axios from "axios";
import { BookOpen, Clock, User, ArrowLeft } from "lucide-react";
import { useNavigate } from "react-router-dom";
import "./pages/AvailableCourse.css";

function AvailableCourses() {
  const [courses, setCourses] = useState([]);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    fetchCourses();
  }, []);

  const fetchCourses = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/courses",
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

  const enrollCourse = async (courseId) => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.post(
        `http://localhost:5000/api/courses/${courseId}/enroll`,
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      alert(response.data.message);
      fetchCourses();
    } catch (error) {
      alert(
        error.response?.data?.message || "Enrollment failed"
      );
    }
  };

  return (
    <div className="available-courses-page">
      <button
        className="available-back-btn"
        onClick={() => navigate("/dashboard")}
      >
        <ArrowLeft size={16} /> Back to Dashboard
      </button>

      <div className="available-heading">
        <h1>Available Courses</h1>
        <p>Explore courses and start your learning journey.</p>
      </div>

      {loading ? (
        <div className="available-empty">Loading courses...</div>
      ) : courses.length === 0 ? (
        <div className="available-empty">No courses available.</div>
      ) : (
        <div className="available-grid">
          {courses.map((course) => {
            const isEnrolled = course.enrolledStudents?.some(
              (studentId) =>
                studentId.toString() ===
                JSON.parse(localStorage.getItem("user") || "{}").id
            );

            return (
              <div className="available-card" key={course._id}>
                <div className="available-icon">
                  <BookOpen size={27} />
                </div>

                <h2>{course.title}</h2>
                <p>{course.description}</p>

                <div className="available-info">
                  <User size={16} /> {course.instructor}
                </div>

                <div className="available-info">
                  <Clock size={16} /> {course.duration}
                </div>

                <span className="available-category">
                  {course.category}
                </span>
                <button
                  className="details-btn"
                  onClick={() => navigate(`/course/${course._id}`)}
                >
                  View Details
                </button>
                <button
                  className="enroll-btn"
                  disabled={isEnrolled}
                  onClick={() => enrollCourse(course._id)}
                >
                  {isEnrolled ? "Enrolled" : "Enroll Now"}
                </button>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default AvailableCourses;
