const express = require('express');
const app = express();
const PORT = 3000;

// Middleware to parse incoming JSON payloads
app.use(express.json());

// In-memory data store
let students = [
  { id: 1, name: 'Aarav Sharma', age: 20, grade: 'A' },
  { id: 2, name: 'Diya Patel', age: 21, grade: 'B' }
];
let nextId = 3;

// GET /students - Retrieve all students
app.get('/students', (req, res) => {
  res.status(200).json(students);
});

// POST /students - Add a new student
app.post('/students', (req, res) => {
  const { name, age, grade } = req.body;

  if (!name || !age || !grade) {
    return res.status(400).json({ error: 'Name, age, and grade are required.' });
  }

  const newStudent = {
    id: nextId++,
    name,
    age,
    grade
  };

  students.push(newStudent);
  res.status(201).json(newStudent);
});

// PUT /students/:id - Update a student by ID
app.put('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const student = students.find(s => s.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found.' });
  }

  const { name, age, grade } = req.body;
  if (name !== undefined) student.name = name;
  if (age !== undefined) student.age = age;
  if (grade !== undefined) student.grade = grade;

  res.status(200).json(student);
});

// DELETE /students/:id - Delete a student
app.delete('/students/:id', (req, res) => {
  const id = parseInt(req.params.id, 10);
  const index = students.findIndex(s => s.id === id);

  if (index === -1) {
    return res.status(404).json({ error: 'Student not found.' });
  }

  const deletedStudent = students.splice(index, 1)[0];
  res.status(200).json({ message: 'Student deleted successfully.', student: deletedStudent });
});

// Start the server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
