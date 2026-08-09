import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import Navbar from "./Navbar";
import { MdEditNote } from "react-icons/md";

const EditStudent = () => {
  const [userForm, setUserForm] = useState({
    name: "",
    email: "",
    rollno: "",
  });

  const [error, setError] = useState("");

  const params = useParams();
  const navigate = useNavigate();

  const inputsHandler = (e) => {
    setUserForm((prevNext) => ({
      ...prevNext,
      [e.target.name]: e.target.value,
    }));

    setError("");
  };

  // Update Student
  const onUpdate = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.put(
        `/api/students/update-student/${params.id}`,
        {
          name: userForm.name,
          email: userForm.email,
          rollno: userForm.rollno,
        }
      );

      console.log({
        status: res.status,
        data: res.data,
      });

      navigate("/student-list");
    } catch (error) {
      console.error("Error updating student:", error);

      setError(
        error.response?.data?.message ||
          "Failed to update student. Please try again."
      );
    }
  };

  // Get Student
  useEffect(() => {
    const getStudent = async () => {
      try {
        const res = await axios.get(
          `/api/students/get-student/${params.id}`
        );

        console.log(res.data);

        setUserForm({
          name: res.data.data.name,
          email: res.data.data.email,
          rollno: res.data.data.rollno,
        });
      } catch (error) {
        console.error("Error fetching student:", error);

        setError(
          error.response?.data?.message ||
            "Failed to load student details."
        );
      }
    };

    getStudent();
  }, [params.id]);

  return (
    <>
      <Navbar />

      <div className="container mt-5">
        <div className="row justify-content-center">
          <div className="col-md-6">

            <div className="card shadow">
              <div className="card-body">

                <h2 className="text-center mb-4">
                  <MdEditNote className="me-2" />
                  Edit Student
                </h2>

                {error && (
                  <div className="alert alert-danger">
                    {error}
                  </div>
                )}

                <form onSubmit={onUpdate}>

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

                  {/* Roll Number */}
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

                  {/* Update Button */}
                  <div className="text-center">
                    <button
                      type="submit"
                      className="btn btn-primary"
                    >
                      <MdEditNote className="me-2" />
                      Update
                    </button>
                  </div>

                </form>

              </div>
            </div>

          </div>
        </div>
      </div>
    </>
  );
};

export default EditStudent;