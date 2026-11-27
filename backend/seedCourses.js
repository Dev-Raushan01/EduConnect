const mongoose = require("mongoose");
const dotenv = require("dotenv");
const Course = require("./models/Course");

dotenv.config();

const courses = [
  {
    title: "Full Stack Web Development",
    description: "Learn frontend and backend development using modern technologies.",
    instructor: "Rahul Sharma",
    category: "Web Development",
    duration: "12 Weeks",
  },
  {
    title: "Data Structures and Algorithms",
    description: "Learn problem solving, algorithms and data structures.",
    instructor: "Amit Verma",
    category: "Computer Science",
    duration: "10 Weeks",
  },
  {
    title: "Python Programming",
    description: "Learn Python fundamentals and practical programming.",
    instructor: "Priya Singh",
    category: "Programming",
    duration: "8 Weeks",
  },
  {
    title: "Database Management System",
    description: "Learn SQL, database design and management.",
    instructor: "Neha Gupta",
    category: "Database",
    duration: "6 Weeks",
  },
  {
    title: "Artificial Intelligence",
    description: "Explore AI concepts and machine learning fundamentals.",
    instructor: "Karan Mehta",
    category: "Artificial Intelligence",
    duration: "10 Weeks",
  },
];

const seedCourses = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    await Course.insertMany(courses);

    console.log("5 courses added successfully!");

    await mongoose.disconnect();
    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
};

seedCourses();