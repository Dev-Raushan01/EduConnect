
import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";
import { BookOpen, Clock, User, ArrowLeft } from "lucide-react";
import "./CourseDetails.css";

function CourseDetails() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [course, setCourse] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchCourse = async () => {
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

        const selectedCourse = response.data.courses.find(
          (item) => item._id === id
        );

        setCourse(selectedCourse || null);
      } catch (error) {
        console.error("Course details error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchCourse();
  }, [id]);

  if (loading) return <h2>Loading course details...</h2>;

  if (!course) return <h2>Course not found.</h2>;

  return (
    <div className="course-details-page">
      <button
        className="details-back-btn"
        onClick={() => navigate("/available-courses")}
      >
        <ArrowLeft size={17} /> Back to Courses
      </button>

      <div className="course-details-card">
        <div className="details-icon">
          <BookOpen size={35} />
        </div>

        <span className="details-category">{course.category}</span>

        <h1>{course.title}</h1>

        <p className="details-description">
          {course.description}
        </p>

        <div className="details-info">
          <User size={19} />
          <span>Instructor: {course.instructor}</span>
        </div>

        <div className="details-info">
          <Clock size={19} />
          <span>Duration: {course.duration}</span>
        </div>

        <div className="details-info">
          <BookOpen size={19} />
          <span>
            Enrolled Students: {course.enrolledStudents?.length || 0}
          </span>
        </div>

        <button
          className="details-enroll-btn"
          onClick={() => navigate("/available-courses")}
        >
          Go to Enrollment
        </button>
      </div>
    </div>
  );
}

export default CourseDetails;
