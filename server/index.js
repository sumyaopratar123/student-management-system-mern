const express = require("express");
const cors = require("cors");
const fs = require("fs");
const path = require("path");
require("dotenv").config();

const app = express();
const PORT = 4000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Local JSON database
const dataFile = path.join(__dirname, "students.json");

// Create students.json if it doesn't exist
if (!fs.existsSync(dataFile)) {
  fs.writeFileSync(dataFile, "[]");
}

// Read students
const getStudents = () => {
  try {
    return JSON.parse(fs.readFileSync(dataFile, "utf8"));
  } catch (error) {
    return [];
  }
};

// Save students
const saveStudents = (students) => {
  fs.writeFileSync(dataFile, JSON.stringify(students, null, 2));
};

// Home
app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "Express Server is Working Successfully 🚀",
  });
});

// GET all students
app.get("/students/", (req, res) => {
  const students = getStudents();

  res.json({
    success: true,
    data: students,
  });
});

// CREATE student
app.post("/students/create-student", (req, res) => {
  try {
    const { name, email, rollno } = req.body;

    if (!name || !email || !rollno) {
      return res.status(400).json({
        success: false,
        message: "All fields are required",
      });
    }

    const students = getStudents();

    const newStudent = {
      _id: Date.now().toString(),
      name,
      email,
      rollno,
    };

    students.push(newStudent);
    saveStudents(students);

    res.status(201).json({
      success: true,
      message: "Student added successfully",
      data: newStudent,
    });
  } catch (error) {
    console.error(error);

    res.status(500).json({
      success: false,
      message: "Failed to add student",
    });
  }
});

// GET single student
app.get("/students/get-student/:id", (req, res) => {
  const students = getStudents();

  const student = students.find(
    (item) => item._id === req.params.id
  );

  if (!student) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  res.json({
    success: true,
    data: student,
  });
});

// UPDATE student
app.put("/students/update-student/:id", (req, res) => {
  const students = getStudents();

  const index = students.findIndex(
    (item) => item._id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  students[index] = {
    ...students[index],
    name: req.body.name,
    email: req.body.email,
    rollno: req.body.rollno,
  };

  saveStudents(students);

  res.json({
    success: true,
    message: "Student updated successfully",
    data: students[index],
  });
});

// DELETE student
app.delete("/students/delete-student/:id", (req, res) => {
  const students = getStudents();

  const filteredStudents = students.filter(
    (item) => item._id !== req.params.id
  );

  if (students.length === filteredStudents.length) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  saveStudents(filteredStudents);

  res.json({
    success: true,
    message: "Student deleted successfully",
  });
});

app.listen(PORT, () => {
  console.log(`🚀 Server running on http://localhost:${PORT}`);
});