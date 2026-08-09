import { useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";
import { FaPlus } from "react-icons/fa";

const CreateStudent = () => {
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    rollno: "",
  });

  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const inputsHandler = (e) => {
    setUserForm({
      ...userForm,
      [e.target.name]: e.target.value,
    });
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    setMessage("");
    setError("");

    try {
      const res = await axios.post(
        "http://localhost:4000/students/create-student",
        userForm
      );

      console.log("Response:", res.data);

      if (res.data.success) {
        setMessage("Student added successfully!");

        setUserForm({
          name: "",
          email: "",
          rollno: "",
        });
      }
    } catch (error) {
      console.error("Error:", error);

      setError(
        error.response?.data?.message ||
          "Failed to add student. Please try again."
      );
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-8">
            <div className="card shadow p-4">

              <h1 className="text-center mb-4">
                <FaPlus className="me-2" />
                Add a Student
              </h1>

              <form onSubmit={onSubmit}>

                <div className="mb-3">
                  <label className="form-label">
                    Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    value={userForm.name}
                    onChange={inputsHandler}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Email
                  </label>

                  <input
                    type="email"
                    name="email"
                    className="form-control"
                    value={userForm.email}
                    onChange={inputsHandler}
                    required
                  />
                </div>

                <div className="mb-3">
                  <label className="form-label">
                    Roll no.
                  </label>

                  <input
                    type="text"
                    name="rollno"
                    className="form-control"
                    value={userForm.rollno}
                    onChange={inputsHandler}
                    required
                  />
                </div>

                <div className="text-center">
                  <button
                    type="submit"
                    className="btn btn-primary"
                  >
                    <FaPlus className="me-2" />
                    Add Student
                  </button>
                </div>

              </form>

              {message && (
                <div className="alert alert-success mt-3">
                  {message}
                </div>
              )}

              {error && (
                <div className="alert alert-danger mt-3">
                  {error}
                </div>
              )}

            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CreateStudent;