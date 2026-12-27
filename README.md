# Student Management API

**CSEC-ASTU Bootcamp - Backend Development**

A beginner-level Student Management REST API built with Node.js and Express.js, following the ASTU CSEC Express 1 lesson.

## Setup

Requirements: Node.js, npm, VS Code, and Postman or Thunder Client.

Open this folder in VS Code, open the terminal, and run:

```bash
npm install
npm start
```

The server should display:

```text
Server running at http://localhost:3000
```

Keep the terminal open while testing. Press `Ctrl + C` to stop the server.

## Student data

The API stores students in a JavaScript array:

```javascript
const students = [
  { id: 1, name: 'Abel' }
];
```

This is temporary in-memory storage, not a database. Data resets when the server restarts, as described in the lesson.

## Endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/` | Welcome message |
| GET | `/api/bootcamp` | Bootcamp information |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Create a student |
| PUT | `/api/students/:id` | Update a student's name |
| DELETE | `/api/students/:id` | Delete a student |

## Status codes

| Code | Meaning |
|---|---|
| 200 | OK |
| 201 | Created |
| 400 | Bad Request: missing name or invalid ID |
| 404 | Not Found: student or route does not exist |
| 500 | Internal Server Error category |

## Test with Postman or Thunder Client

Base URL: `http://localhost:3000`

For POST and PUT, choose Body → JSON.

### 1. Welcome route
- GET `http://localhost:3000/`

### 2. Bootcamp route
- GET `http://localhost:3000/api/bootcamp`

Expected JSON:

```json
{
  "bootcamp": "CSEC-ASTU Bootcamp",
  "topic": "Express 1"
}
```

### 3. Get all students
- GET `http://localhost:3000/api/students`

Initial response:

```json
[
  {
    "id": 1,
    "name": "Abel"
  }
]
```

### 4. Create a student
- POST `http://localhost:3000/api/students`
- JSON body:

```json
{
  "name": "Meron"
}
```

Expected: `201 Created`, with the new student in the response.

### 5. Test missing name
- POST `http://localhost:3000/api/students`
- JSON body:

```json
{}
```

Expected: `400 Bad Request`.

### 6. Get one student
- GET `http://localhost:3000/api/students/1`

### 7. Update a student
- PUT `http://localhost:3000/api/students/1`
- JSON body:

```json
{
  "name": "Abel Bekele"
}
```

Expected: `200 OK`.

### 8. Delete a student
- DELETE `http://localhost:3000/api/students/1`

Expected: `200 OK`.

### 9. Test a missing student
- GET `http://localhost:3000/api/students/999`

Expected: `404 Not Found`.

## Concepts used from Express 1

- `require('express')` loads Express.
- `express()` creates the application.
- `app.use(express.json())` parses JSON request bodies into `req.body`.
- `app.get()`, `app.post()`, `app.put()`, and `app.delete()` define routes.
- `req` contains information sent by the client.
- `res` sends the response.
- `res.status()` sets the HTTP status code.
- `res.json()` sends JSON.
- `app.listen()` starts the server.

## Push to a public GitHub repository

1. Create a public GitHub repository named `astu-student-management-api`.
2. Open the terminal in this project folder.
3. Run these commands, replacing `YOUR-USERNAME` with your GitHub username:

```bash
git init
git add .
git commit -m "Create Student Management API"
git branch -M main
git remote add origin https://github.com/YOUR-USERNAME/astu-student-management-api.git
git push -u origin main
```

The `.gitignore` file excludes `node_modules`, so do not upload that folder.

## Submission checklist

- [ ] Install dependencies and start the server.
- [ ] Test Create, Read, Update, and Delete.
- [ ] Test missing name validation.
- [ ] Test a missing student and invalid ID.
- [ ] Check JSON responses and status codes.
- [ ] Push the project to a public GitHub repository.
- [ ] Copy the public repository URL for submission.
