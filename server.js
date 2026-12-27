// Student Management API - CSEC-ASTU Backend Development
const express = require('express');
const app = express();
const PORT = 3000;

// Read JSON request bodies before the routes.
app.use(express.json());

// Temporary student data stored in a JavaScript array.
const students = [
  { id: 1, name: 'Abel' }
];
let nextId = 2;

// GET / - welcome message
app.get('/', (req, res) => {
  res.send('Welcome to the CSEC-ASTU Student Management API!');
});

// GET /api/bootcamp - bootcamp information
app.get('/api/bootcamp', (req, res) => {
  res.json({
    bootcamp: 'CSEC-ASTU Bootcamp',
    topic: 'Express 1'
  });
});

// READ - get all students
app.get('/api/students', (req, res) => {
  res.status(200).json(students);
});

// READ - get one student using the ID in the URL
app.get('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Student ID must be a positive number' });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  res.status(200).json(student);
});

// CREATE - add a student
app.post('/api/students', (req, res) => {
  const name = req.body && req.body.name;

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name is required' });
  }

  const student = {
    id: nextId,
    name: name.trim()
  };

  students.push(student);
  nextId++;

  res.status(201).json(student);
});

// UPDATE - change a student's name
app.put('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);
  const name = req.body && req.body.name;

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Student ID must be a positive number' });
  }

  const student = students.find((student) => student.id === id);

  if (!student) {
    return res.status(404).json({ error: 'Student not found' });
  }

  if (typeof name !== 'string' || name.trim() === '') {
    return res.status(400).json({ error: 'name is required' });
  }

  student.name = name.trim();

  res.status(200).json({
    message: 'Student updated successfully',
    student: student
  });
});

// DELETE - remove a student
app.delete('/api/students/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id) || id < 1) {
    return res.status(400).json({ error: 'Student ID must be a positive number' });
  }

  const studentIndex = students.findIndex((student) => student.id === id);

  if (studentIndex === -1) {
    return res.status(404).json({ error: 'Student not found' });
  }

  const deletedStudent = students.splice(studentIndex, 1);

  res.status(200).json({
    message: 'Student deleted successfully',
    student: deletedStudent[0]
  });
});

// Response for a route that does not exist
app.use((req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Start the server
app.listen(PORT, () => {
  console.log('Server running at http://localhost:' + PORT);
});
