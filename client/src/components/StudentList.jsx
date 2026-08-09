import { useState, useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const StudentList = () => {
  const [userForm, setUserForm] = useState([]);
  const [error, setError] = useState("");

  // Get all students
  const getStudents = async () => {
    try {
      const res = await axios.get("/api/students/");

      console.log("Students:", res.data);

      setUserForm(res.data.data || []);
      setError("");
    } catch (error) {
      console.error("Error fetching students:", error);

      setError(
        error.response?.data?.message ||
          "Failed to load students."
      );
    }
  };

  // Delete student
  const deleteStudent = async (_id) => {
    try {
      await axios.delete(
        `/api/students/delete-student/${_id}`
      );

      console.log("Data successfully deleted!");

      // Refresh student list
      getStudents();
    } catch (error) {
      console.error("Error deleting student:", error);

      setError(
        error.response?.data?.message ||
          "Failed to delete student."
      );
    }
  };

  // Load students when page opens
  useEffect(() => {
    getStudents();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h2>
            Students List
          </h2>

          <Link
            to="/create-student"
            className="btn btn-primary"
          >
            Add Student
          </Link>
        </div>

        {error && (
          <div className="alert alert-danger">
            {error}
          </div>
        )}

        <div className="table-responsive">

          <table className="table table-bordered table-striped">

            <thead className="table-dark">
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Roll no</th>
                <th>Action</th>
              </tr>
            </thead>

            <tbody>

              {userForm.length > 0 ? (
                userForm.map((user) => (
                  <tr key={user._id}>

                    <td>
                      {user.name}
                    </td>

                    <td>
                      {user.email}
                    </td>

                    <td>
                      {user.rollno}
                    </td>

                    <td>

                      {/* Edit */}
                      <Link
                        className="btn btn-primary btn-sm me-2"
                        to={"/edit-student/" + user._id}
                      >
                        <FaEdit className="me-1" />
                        Edit
                      </Link>

                      {/* Delete */}
                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() =>
                          deleteStudent(user._id)
                        }
                      >
                        <MdDeleteForever className="me-1" />
                        Delete
                      </button>

                    </td>

                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center"
                  >
                    No students found
                  </td>
                </tr>
              )}

            </tbody>

          </table>

        </div>

      </div>
    </>
  );
};

export default StudentList;