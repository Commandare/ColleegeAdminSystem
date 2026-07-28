/*
--------------------------------------------------------------------------
File: studentRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Defines all HTTP routes related to student records.

Description:
Routes act as the entry point into the application. When a request
arrives from a web browser, Postman, or another application, Express
determines which controller function should process that request.

This file does NOT:
- Access the database
- Execute SQL queries
- Contain business logic

Those responsibilities belong to the Student Controller.

----------------
Current Endpoints
----------------

GET    /students
GET    /students/:id
POST   /students
PUT    /students/:id
DELETE /students/:id
--------------------------------------------------------------------------
*/

const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");

/*
--------------------------------------------------------------------------
GET /students
--------------------------------------------------------------------------
Purpose:
Retrieve every student stored in the database.
--------------------------------------------------------------------------
*/
router.get("/", studentController.getStudents);

/*
--------------------------------------------------------------------------
GET /students/:id
--------------------------------------------------------------------------
Purpose:
Retrieve one student using the StudentID.
--------------------------------------------------------------------------
*/
router.get("/:id", studentController.getStudentById);

/*
--------------------------------------------------------------------------
POST /students
--------------------------------------------------------------------------
Purpose:
Create a new student record.
--------------------------------------------------------------------------
*/
router.post("/", studentController.createStudent);

/*
--------------------------------------------------------------------------
PUT /students/:id
--------------------------------------------------------------------------
Purpose:
Update an existing student.
--------------------------------------------------------------------------
*/
router.put("/:id", studentController.updateStudent);

/*
--------------------------------------------------------------------------
DELETE /students/:id
--------------------------------------------------------------------------
Purpose:
Delete a student record.
--------------------------------------------------------------------------
*/
router.delete("/:id", studentController.deleteStudent);

/*
--------------------------------------------------------------------------
Export Router
--------------------------------------------------------------------------
Makes this router available to app.js.

Example:

app.use("/students", studentRoutes);
--------------------------------------------------------------------------
*/

module.exports = router;