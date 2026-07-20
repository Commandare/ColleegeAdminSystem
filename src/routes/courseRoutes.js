/*
---------------------------------------------
File:
courseRoutes.js

Purpose:
Defines API endpoints related to courses.

Responsibilities:
- Receive course requests
- Send requests to controllers
---------------------------------------------
*/


const express = require("express");

const router = express.Router();


// ---------------------------------------------
// Import Controller
//
// Loads course functions from the controller.
// ---------------------------------------------

const courseController = require("../controllers/courseController");

console.log("COURSE CONTROLLER TEST:");
console.log(courseController);


// ---------------------------------------------
// GET /courses
//
// Purpose:
// Return all courses from the database.
// ---------------------------------------------

router.get("/", courseController.getAllCourses);



// ---------------------------------------------
// Export Router
// ---------------------------------------------

module.exports = router;