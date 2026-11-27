import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
  BookOpen,
  Users,
  LayoutDashboard,
  GraduationCap,
  Settings,
} from "lucide-react";

import "./AdminDashboard.css";

function AdminDashboard() {
  const user = JSON.parse(localStorage.getItem("user") || "null");

  const [totalStudents, setTotalStudents] = useState(0);
  const [totalCourses, setTotalCourses] = useState(0);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const token = localStorage.getItem("token");

        const config = {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        };

        const studentsRes = await axios.get(
          "http://localhost:5000/api/admin/students",
          config
        );

        const coursesRes = await axios.get(
          "http://localhost:5000/api/courses",
          config
        );

        setTotalStudents(studentsRes.data.totalStudents);
        setTotalCourses(coursesRes.data.courses.length);
      } catch (error) {
        console.log("Admin Dashboard Error:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="admin-container">
      <aside className="admin-sidebar">
        <div className="admin-logo">EduConnect</div>

        <h3>ADMIN MENU</h3>

        <Link to="/admin" className="active">
          <LayoutDashboard size={20} />
          <span>Dashboard</span>
        </Link>

        <Link to="/admin">
          <BookOpen size={20} />
          <span>Manage Courses</span>
        </Link>

        <Link to="/admin/students">
  <Users size={20} />
  <span>Manage Students</span>
</Link>

        <Link to="/admin/courses">
         <BookOpen size={20} />
         <span>Manage Courses</span>
        </Link>

        <Link to="/dashboard">
          <GraduationCap size={20} />
          <span>Student Dashboard</span>
        </Link>
      </aside>

      <main className="admin-main">
        <div className="admin-header">
          <div>
            <h1>Admin Dashboard</h1>
            <p>Welcome back! Here's what's happening with EduConnect.</p>
          </div>

          <div className="admin-user">
            {user?.name || "Admin"}
          </div>
        </div>

        <div className="admin-cards">
          <div className="admin-card">
            <div className="admin-card-icon">
              <Users size={25} />
            </div>
            <h3>Total Students</h3>
            <h2>{totalStudents}</h2>
          </div>

          <div className="admin-card">
            <div className="admin-card-icon">
              <BookOpen size={25} />
            </div>
            <h3>Total Courses</h3>
            <h2>{totalCourses}</h2>
          </div>
        </div>

        <div className="admin-section">
          <h2>Platform Overview</h2>
          <p>Manage your courses and monitor registered students.</p>
        </div>

        <Link to="/dashboard" className="admin-back">
          ← Back to Student Dashboard
        </Link>
      </main>
    </div>
  );
}

export default AdminDashboard;