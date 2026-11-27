const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getCourses,
  getMyCourses,
  enrollCourse,
} = require("../controllers/courseController");

router.get("/", protect, getCourses);
router.get("/my-courses", protect, getMyCourses);

// Enroll in a course
router.post("/:id/enroll", protect, enrollCourse);

module.exports = router;