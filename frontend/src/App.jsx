import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import MyCourses from "./pages/MyCourses.jsx";
import Home from "./home.jsx";
import Login from "./pages/login.jsx";
import Register from "./pages/register.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ProtectedRoute from "./components/ProtectedRoute.jsx";
import AdminRoute from "./components/AdminRoute.jsx";
import AdminDashboard from "./pages/AdminDashboard.jsx";
import AvailableCourses from "./AvailableCourse.jsx";
import CourseDetails from "./pages/CourseDetails.jsx";
import Profile from "./pages/Profile.jsx";
import ManageCourses from "./pages/ManageCourses.jsx";
import ManageStudents from "./pages/ManageStudents.jsx";
import ForgotPassword from "./pages/ForgotPassword.jsx";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/forgot-password" element={<ForgotPassword />} />

        {/* Admin Routes */}
        <Route element={<AdminRoute />}>
          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/courses" element={<ManageCourses />} />
          <Route path="/admin/students" element={<ManageStudents />} />
        </Route>

        {/* Student Routes */}
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/my-courses" element={<MyCourses />} />
          <Route path="/course/:id" element={<CourseDetails />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/available-courses" element={<AvailableCourses />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;