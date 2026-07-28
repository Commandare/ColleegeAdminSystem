/*
--------------------------------------------------------------------------
File: enrollmentRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Defines all HTTP routes related to student enrollments.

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
----------------

GET    /enrollments
GET    /enrollments/:id
POST   /enrollments
PUT    /enrollments/:id
DELETE /enrollments/:id

----------------
Future Endpoints
----------------

GET    /students/:id/schedule
GET    /courses/:id/students
--------------------------------------------------------------------------
*/

const express = require("express");

const router = express.Router();

const enrollmentController = require("../controllers/enrollmentController");

/*
--------------------------------------------------------------------------
GET /enrollments
--------------------------------------------------------------------------

Purpose:
Retrieve every enrollment stored in the database.

Controller:
enrollmentController.getEnrollments()
--------------------------------------------------------------------------
*/
router.get("/", enrollmentController.getEnrollments);

/*
--------------------------------------------------------------------------
GET /enrollments/:id
--------------------------------------------------------------------------

Purpose:
Retrieve a single enrollment using its EnrollmentID.

Controller:
enrollmentController.getEnrollmentById()
--------------------------------------------------------------------------
*/
router.get("/:id", enrollmentController.getEnrollmentById);

/*
--------------------------------------------------------------------------
POST /enrollments
--------------------------------------------------------------------------

Purpose:
Register a student in a course.

Expected JSON Body:

{
    "StudentID": 2,
    "CourseID": 4,
    "Semester": "Fall 2026",
    "Grade": null
}

Controller:
enrollmentController.createEnrollment()
--------------------------------------------------------------------------
*/
router.post("/", enrollmentController.createEnrollment);

/*
--------------------------------------------------------------------------
PUT /enrollments/:id
--------------------------------------------------------------------------

Purpose:
Update an existing enrollment record.

Controller:
enrollmentController.updateEnrollment()
--------------------------------------------------------------------------
*/
router.put("/:id", enrollmentController.updateEnrollment);

/*
--------------------------------------------------------------------------
DELETE /enrollments/:id
--------------------------------------------------------------------------

Purpose:
Remove an enrollment record from the database.

Example:

DELETE http://localhost:3000/enrollments/5

Controller:
enrollmentController.deleteEnrollment()
--------------------------------------------------------------------------
*/
router.delete("/:id", enrollmentController.deleteEnrollment);

/*
--------------------------------------------------------------------------
Export Router
--------------------------------------------------------------------------

Makes this router available to app.js.

Example:

app.use("/enrollments", enrollmentRoutes);
--------------------------------------------------------------------------
*/

module.exports = router;