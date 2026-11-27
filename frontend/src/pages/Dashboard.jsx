import { Link } from "react-router-dom";
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  LayoutDashboard,
  BookOpen,
  CalendarCheck,
  ClipboardList,
  User,
  Settings,
  LogOut,
  Bell,
  GraduationCap,
  Clock,
  ArrowUpRight,
} from "lucide-react";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  const [user, setUser] = useState(() => {
  try {
    return JSON.parse(localStorage.getItem("user")) || {};
  } catch {
    return {};
  }
});

useEffect(() => {
  const fetchDashboard = async () => {
    try {
      const token = localStorage.getItem("token");

      const response = await axios.get(
        "http://localhost:5000/api/dashboard",
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );

      setUser(response.data.user);
      localStorage.setItem("user", JSON.stringify(response.data.user));
    } catch (error) {
      console.error("Dashboard error:", error);

      if (error.response?.status === 401) {
        localStorage.removeItem("token");
        localStorage.removeItem("user");
        navigate("/login");
      }
    }
  };

  fetchDashboard();
}, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  const firstName = user.name?.split(" ")[0] || "Student";

  return (
    <div className="dashboard">
      <aside className="dashboard-sidebar">
        <div className="dashboard-logo">
          <div className="logo-icon">
            <GraduationCap size={25} />
          </div>
          <span>EduConnect</span>
        </div>

        <p className="sidebar-heading">MAIN MENU</p>

        <nav className="sidebar-nav">
          <a href="#dashboard" className="sidebar-link active">
            <LayoutDashboard size={19} />
            <span>Dashboard</span>
          </a>

          <Link to="/my-courses" className="sidebar-link">
            <BookOpen size={19} />
            <span>My Courses</span>
          </Link>
          
          <Link to="/available-courses" className="sidebar-link">
            <BookOpen size={18} />
            <span>Available Courses</span>
          </Link>

          <a href="#attendance" className="sidebar-link">
            <CalendarCheck size={19} />
            <span>Attendance</span>
          </a>

          <a href="#results" className="sidebar-link">
            <ClipboardList size={19} />
            <span>Results</span>
          </a>
        </nav>

        <Link to="/profile" className="sidebar-link">
            <User size={19} />
            <span>My Profile</span>
          </Link>

        <div className="sidebar-bottom">
          <a href="#settings" className="sidebar-link">
            <Settings size={19} />
            <span>Settings</span>
          </a>

          <button className="sidebar-link logout-btn" onClick={handleLogout}>
            <LogOut size={19} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      <main className="dashboard-main">
        <header className="dashboard-header">
          <div>
            <h2>Dashboard</h2>
            <p>Welcome back! Here's what's happening today.</p>
          </div>

          <div className="header-right">
            <button className="notification-btn">
              <Bell size={20} />
            </button>

            <div className="header-user">
              <div className="user-avatar">
                {firstName.charAt(0).toUpperCase()}
              </div>
              <div>
                <strong>{user.name || "Student"}</strong>
                <span>{user.role || "Student"}</span>
              </div>
            </div>
          </div>
        </header>

        <section className="welcome-section">
          <div>
            <span className="welcome-tag">STUDENT PORTAL</span>
            <h1>Hello, {firstName}! 👋</h1>
            <p>Ready to continue your learning journey?</p>
          </div>

          <div className="welcome-icon">
            <GraduationCap size={65} />
          </div>
        </section>

        <section className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon purple">
              <BookOpen size={23} />
            </div>
            <p>Total Courses</p>
            <h2>06</h2>
            <span>Enrolled courses</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon green">
              <CalendarCheck size={23} />
            </div>
            <p>Attendance</p>
            <h2>85%</h2>
            <span>Overall attendance</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon orange">
              <ClipboardList size={23} />
            </div>
            <p>Assignments</p>
            <h2>04</h2>
            <span>Pending assignments</span>
          </div>

          <div className="stat-card">
            <div className="stat-icon blue">
              <GraduationCap size={23} />
            </div>
            <p>Average Grade</p>
            <h2>A+</h2>
            <span>Academic performance</span>
          </div>
        </section>

        <section className="dashboard-content-grid">
          <div className="dashboard-panel">
            <div className="panel-header">
              <div>
                <h3>Recent Activities</h3>
                <p>Your latest academic updates</p>
              </div>
              <button className="view-all-btn">
                View all <ArrowUpRight size={16} />
              </button>
            </div>

            <div className="activity-item">
              <div className="activity-icon purple">
                <BookOpen size={19} />
              </div>
              <div className="activity-info">
                <strong>Course Enrollment</strong>
                <p>You enrolled in a new course</p>
              </div>
              <span className="activity-time">Recently</span>
            </div>

            <div className="activity-item">
              <div className="activity-icon green">
                <ClipboardList size={19} />
              </div>
              <div className="activity-info">
                <strong>Assignment Update</strong>
                <p>Check your pending assignments</p>
              </div>
              <span className="activity-time">Recently</span>
            </div>

            <div className="activity-item">
              <div className="activity-icon orange">
                <CalendarCheck size={19} />
              </div>
              <div className="activity-info">
                <strong>Attendance Record</strong>
                <p>Your attendance information is available</p>
              </div>
              <span className="activity-time">Recently</span>
            </div>
          </div>

          <div className="dashboard-panel profile-panel">
            <div className="panel-header">
              <div>
                <h3>My Profile</h3>
                <p>Your account information</p>
              </div>
              <User size={21} />
            </div>

            <div className="profile-avatar">
              {firstName.charAt(0).toUpperCase()}
            </div>

            <h3 className="profile-name">{user.name || "Student"}</h3>
            <p className="profile-role">{user.role || "Student"}</p>

            <div className="profile-detail">
              <span>Email Address</span>
              <strong>{user.email || "Not available"}</strong>
            </div>

            <div className="profile-detail">
              <span>Account Type</span>
              <strong>{user.role || "Student"}</strong>
            </div>
          </div>
        </section>

        <footer className="dashboard-footer">
          © 2026 EduConnect. All rights reserved.
        </footer>
      </main>
    </div>
  );
}

export default Dashboard;
