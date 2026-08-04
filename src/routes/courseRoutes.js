/*
--------------------------------------------------------------------------
File: courseRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Defines all HTTP routes related to courses.

Description:
Routes act as the entry point into the application. When a request
arrives from a web browser, Postman, or another application, Express
determines which controller function should process that request.

This file does NOT:
- Access the database
- Execute SQL queries
- Contain business logic

Those responsibilities belong to the Course Controller.

----------------
Current Endpoints
----------------

GET    /courses
GET    /courses/:id
POST   /courses
PUT    /courses/:id
DELETE /courses/:id
--------------------------------------------------------------------------
*/

const express = require("express");

const router = express.Router();

const courseController = require("../controllers/courseController");

/*
--------------------------------------------------------------------------
GET /courses
--------------------------------------------------------------------------
Purpose:
Retrieve every course stored in the database.
--------------------------------------------------------------------------
*/
router.get("/", courseController.getCourses);

/*
--------------------------------------------------------------------------
GET /courses/:id
--------------------------------------------------------------------------
Purpose:
Retrieve one course using the CourseID.
--------------------------------------------------------------------------
*/
router.get("/:id", courseController.getCourseById);

/*
--------------------------------------------------------------------------
POST /courses
--------------------------------------------------------------------------
Purpose:
Create a new course.
--------------------------------------------------------------------------
*/
router.post("/", courseController.createCourse);

/*
--------------------------------------------------------------------------
PUT /courses/:id
--------------------------------------------------------------------------
Purpose:
Update an existing course.
--------------------------------------------------------------------------
*/
router.put("/:id", courseController.updateCourse);

/*
--------------------------------------------------------------------------
DELETE /courses/:id
--------------------------------------------------------------------------
Purpose:
Delete a course.
--------------------------------------------------------------------------
*/
router.delete("/:id", courseController.deleteCourse);


/*
--------------------------------------------------------------------------
Export Router
--------------------------------------------------------------------------
Makes this router available to app.js.

Example:

app.use("/courses", courseRoutes);
--------------------------------------------------------------------------
*/

module.exports = router;