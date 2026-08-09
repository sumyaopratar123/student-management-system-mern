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

  const [send, setSend] = useState(false);
  const [error, setError] = useState("");

  const inputsHandler = (e) => {
    setUserForm((prevNext) => ({
      ...prevNext,
      [e.target.name]: e.target.value,
    }));

    setSend(false);
    setError("");
  };

  const onSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "/api/students/create-student",
        userForm
      );

      console.log(res.data);

      setSend(true);

      setUserForm({
        name: "",
        email: "",
        rollno: "",
      });
    } catch (error) {
      console.error("Error adding student:", error);

      setError(
        error.response?.data?.message ||
          "Failed to add student. Please try again."
      );

      setSend(false);
    }
  };

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="card shadow">
              <div className="card-body">

                <h2 className="text-center mb-4">
                  <FaPlus className="me-2" />
                  Add a Student
                </h2>

                <form onSubmit={onSubmit}>

                  {/* Name */}
                  <div className="mb-3">
                    <label className="form-label">
                      Name
                    </label>

                    <input
                      type="text"
                      name="name"
                      className="form-control"
                      placeholder="Enter student name"
                      value={userForm.name}
                      onChange={inputsHandler}
                      required
                    />
                  </div>

                  {/* Email */}
                  <div className="mb-3">
                    <label className="form-label">
                      Email
                    </label>

                    <input
                      type="email"
                      name="email"
                      className="form-control"
                      placeholder="Enter student email"
                      value={userForm.email}
                      onChange={inputsHandler}
                      required
                    />
                  </div>

                  {/* Roll No */}
                  <div className="mb-3">
                    <label className="form-label">
                      Roll no.
                    </label>

                    <input
                      type="text"
                      name="rollno"
                      className="form-control"
                      placeholder="Enter roll number"
                      value={userForm.rollno}
                      onChange={inputsHandler}
                      required
                    />
                  </div>

                  {/* Submit Button */}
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

                {/* Success Message */}
                {send && (
                  <div className="alert alert-success mt-3">
                    Added Successfully!
                  </div>
                )}

                {/* Error Message */}
                {error && (
                  <div className="alert alert-danger mt-3">
                    {error}
                  </div>
                )}

              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default CreateStudent;