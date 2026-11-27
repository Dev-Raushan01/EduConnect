
const express = require("express");
const router = express.Router();

const protect = require("../middleware/authMiddleware");

const {
  getDashboard,
  updateProfile,
  changePassword,
} = require("../controllers/dashboardController");

router.get("/", protect, getDashboard);

router.put("/profile", protect, updateProfile);

router.put("/change-password", protect, changePassword);

module.exports = router;
