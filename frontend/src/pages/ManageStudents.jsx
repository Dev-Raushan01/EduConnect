
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ManageStudent.css";

function ManageStudents() {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStudents = async () => {
      try {
        const token = localStorage.getItem("token");

        const response = await axios.get(
          "http://localhost:5000/api/admin/students",
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );

        setStudents(response.data.students || []);
      } catch (error) {
        console.log("Fetch Students Error:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchStudents();
  }, []);

  return (
    <div className="manage-students">

      <div className="students-header">
        <h1>Manage Students</h1>
        <p>View all registered students on EduConnect.</p>
      </div>

      <div className="students-summary">
        <h3>Total Students</h3>
        <h2>{students.length}</h2>
      </div>

      <div className="students-table-container">
        {loading ? (
          <p>Loading students...</p>
        ) : students.length === 0 ? (
          <div className="no-students">
            No students registered yet.
          </div>
        ) : (
          <table className="students-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Name</th>
                <th>Email</th>
                <th>Role</th>
                <th>Registered On</th>
              </tr>
            </thead>

            <tbody>
              {students.map((student, index) => (
                <tr key={student._id}>
                  <td>{index + 1}</td>
                  <td>{student.name}</td>
                  <td>{student.email}</td>
                  <td>
                    <span className="student-role">
                      {student.role}
                    </span>
                  </td>
                  <td>
                    {student.createdAt
                      ? new Date(student.createdAt).toLocaleDateString()
                      : "N/A"}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

    </div>
  );
}

export default ManageStudents;
