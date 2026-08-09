import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Navbar from "./Navbar";
import { FaEdit } from "react-icons/fa";
import { MdDeleteForever } from "react-icons/md";

const StudentList = () => {
  const [students, setStudents] = useState([]);

  const getStudents = async () => {
    try {
      const res = await axios.get("http://localhost:4000/students/");

      console.log("Students:", res.data);

      setStudents(res.data.data || []);
    } catch (error) {
      console.error("Error fetching students:", error);
    }
  };

  const deleteStudent = async (id) => {
    try {
      await axios.delete(
        "http://localhost:4000/students/delete-student/" + id
      );

      getStudents();
    } catch (error) {
      console.error("Delete error:", error);
    }
  };

  useEffect(() => {
    getStudents();
  }, []);

  return (
    <>
      <Navbar />

      <div className="container mt-5">

        <div className="d-flex justify-content-between align-items-center mb-4">
          <h1>Students List</h1>

          <Link
            to="/create-student"
            className="btn btn-primary"
          >
            Add Student
          </Link>
        </div>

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

            {students.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center">
                  No students found
                </td>
              </tr>
            ) : (
              students.map((student) => (
                <tr key={student._id}>

                  <td>{student.name}</td>

                  <td>{student.email}</td>

                  <td>{student.rollno}</td>

                  <td>

                    <Link
                      to={"/edit-student/" + student._id}
                      className="btn btn-primary btn-sm me-2"
                    >
                      <FaEdit /> Edit
                    </Link>

                    <button
                      className="btn btn-danger btn-sm"
                      onClick={() =>
                        deleteStudent(student._id)
                      }
                    >
                      <MdDeleteForever /> Delete
                    </button>

                  </td>

                </tr>
              ))
            )}

          </tbody>

        </table>

      </div>
    </>
  );
};

export default StudentList;