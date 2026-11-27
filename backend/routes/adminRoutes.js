const User = require("../models/Users");
const Course = require("../models/Course");
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

const {
  addCourse,
  updateCourse,
  deleteCourse,
} = require("../controllers/courseController");

// Admin Dashboard
router.get("/dashboard", protect, admin, (req, res) => {
  res.status(200).json({
    success: true,
    message: "Welcome to Admin Dashboard",
    admin: req.user,
  });
});

// Course Management
router.post("/courses", protect, admin, addCourse);

router.put("/courses/:id", protect, admin, updateCourse);

router.delete("/courses/:id", protect, admin, deleteCourse);

module.exports = router;

// Get All Students
router.get("/students", protect, admin, async (req, res) => {
  try {
    const students = await User.find({ role: "student" })
      .select("-password")
      .sort({ createdAt: -1 });

    res.status(200).json({
      success: true,
      totalStudents: students.length,
      students,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch students",
    });
  }
});
