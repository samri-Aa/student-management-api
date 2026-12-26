# Student Management REST API

A REST API built using Node.js and Express.js
to manage student records.

## Features

- Create a student
- Get all students
- Get a student by ID
- Update student information
- Delete a student
- Handle errors and missing students

## Technologies Used

- Node.js
- Express.js
- JavaScript

## Installation

1. Clone the repository.
2. Install dependencies:

   npm install

3. Start the server:

   node server.js

The server runs at http://localhost:3000

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | /api/students | Get all students |
| GET | /api/students/:id | Get one student |
| POST | /api/students | Add a student |
| PUT | /api/students/:id | Update a student |
| DELETE | /api/students/:id | Delete a student |