
const express = require('express');

const app = express();
const PORT = 3000;

// Middleware to read JSON data
app.use(express.json());

// Temporary student data
let students = [
    { id: 1, name: 'Abel', age: 20, department: 'Computer Science' },
    { id: 2, name: 'Sara', age: 21, department: 'Information Technology' },
    { id: 3, name: 'Miki', age: 19, department: 'Software Engineering' }
];

// HOME ROUTE
app.get('/', (req, res) => {
    res.send('Welcome to Student Management API!');
});

// GET - Retrieve all students
app.get('/api/students', (req, res) => {
    res.status(200).json(students);
});

// GET - Retrieve one student by ID
app.get('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    res.status(200).json(student);
});

// POST - Add a new student
app.post('/api/students', (req, res) => {
    const { name, age, department } = req.body;

    if (!name || !age || !department) {
        return res.status(400).json({
            message: 'Please provide name, age, and department'
        });
    }

    const newStudent = {
        id: students.length > 0
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name,
        age,
        department
    };

    students.push(newStudent);

    res.status(201).json({
        message: 'Student added successfully',
        student: newStudent
    });
});

// PUT - Update an existing student
app.put('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    const { name, age, department } = req.body;

    if (!name || !age || !department) {
        return res.status(400).json({
            message: 'Please provide name, age, and department'
        });
    }

    student.name = name;
    student.age = age;
    student.department = department;

    res.status(200).json({
        message: 'Student updated successfully',
        student: student
    });
});

// DELETE - Remove a student
app.delete('/api/students/:id', (req, res) => {
    const id = parseInt(req.params.id);

    const studentIndex = students.findIndex(s => s.id === id);

    if (studentIndex === -1) {
        return res.status(404).json({
            message: 'Student not found'
        });
    }

    const deletedStudent = students.splice(studentIndex, 1);

    res.status(200).json({
        message: 'Student deleted successfully',
        student: deletedStudent[0]
    });
});

// START THE SERVER
app.listen(PORT, () => {
    console.log(`Server is running at http://localhost:${PORT}`);
});
