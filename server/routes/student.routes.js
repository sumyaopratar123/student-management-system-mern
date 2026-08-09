const express = require("express");

const router = express.Router();

// Temporary memory storage
let students = [];

// GET all students
router.get("/", (req, res) => {
  res.json({
    success: true,
    data: students,
  });
});

// CREATE student
router.post("/create-student", (req, res) => {
  const { name, email, rollno } = req.body;

  if (!name || !email || !rollno) {
    return res.status(400).json({
      success: false,
      message: "All fields are required",
    });
  }

  const student = {
    _id: Date.now().toString(),
    name,
    email,
    rollno,
  };

  students.push(student);

  res.status(201).json({
    success: true,
    message: "Student added successfully",
    data: student,
  });
});

// GET single student
router.get("/get-student/:id", (req, res) => {
  const student = students.find(
    (student) => student._id === req.params.id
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
router.put("/update-student/:id", (req, res) => {
  const index = students.findIndex(
    (student) => student._id === req.params.id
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

  res.json({
    success: true,
    message: "Student updated successfully",
    data: students[index],
  });
});

// DELETE student
router.delete("/delete-student/:id", (req, res) => {
  const index = students.findIndex(
    (student) => student._id === req.params.id
  );

  if (index === -1) {
    return res.status(404).json({
      success: false,
      message: "Student not found",
    });
  }

  const deletedStudent = students.splice(index, 1);

  res.json({
    success: true,
    message: "Student deleted successfully",
    data: deletedStudent[0],
  });
});

module.exports = router;