/*
--------------------------------------------------------------------------
File: enrollmentRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
This file defines all HTTP routes related to student enrollments.

Description:
Routes act as the entry point into the application. When a request
arrives from a web browser, Postman, or another application, Express
determines which controller function should process that request.
This file does NOT:
- Access the database
- Execute SQL queries
- Contain business logic
Those responsibilities belong to the Enrollment Controller.

----------------
Current Endpoints
-----------------
GET    /enrollments           Returns every enrollment in the system.
POST   /enrollments           Registers a student in a course.
DELETE /enrollments/:id       Removes an enrollment record.

----------------
Future Endpoints
----------------
GET    /enrollments/:id       Retrieve a single enrollment.
PUT    /enrollments/:id       Update an enrollment.
GET    /students/:id/schedule Retrieve a student's class schedule.
GET    /courses/:id/students  Retrieve all students enrolled in a specific course.
*/
const express = require("express");
const router = express.Router();
const enrollmentController = require("../controllers/enrollmentController");

/*
--------------------------------------------------------------------------
GET /enrollments
--------------------------------------------------------------------------
Purpose: Retrieve every enrollment record from the database.
Returns: A JSON array containing enrollment information.
*/
router.get("/", enrollmentController.getEnrollments);

/*
--------------------------------------------------------------------------
POST /enrollments
--------------------------------------------------------------------------
Purpose:
Register a student in a course.
Expected JSON Body:
{ "StudentID": 2,
  "CourseID": 4,
  "Semester": "Fall
  "Grade": "In Progress"
}*/
router.post("/", enrollmentController.createEnrollment);

/*
--------------------------------------------------------------------------
DELETE /enrollments/:id
--------------------------------------------------------------------------
Removes an enrollment record.
Example: DELETE http://localhost:3000/enrollments/5
:id represents the EnrollmentID stored in the database.
*/
router.delete("/:id", enrollmentController.deleteEnrollment);


/*
--------------------------------------------------------------------------
Export Router
--------------------------------------------------------------------------
Makes this router available to app.js.
In app.js we will register it using:
app.use("/enrollments", enrollmentRoutes);
*/
module.exports = router;