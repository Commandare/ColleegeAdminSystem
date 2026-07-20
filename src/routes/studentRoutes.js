/*---------------------------------------------
File:
studentRoutes.js

Purpose:
Defines URLs related to students.

Responsibilities:
- Receive HTTP requests
- Send requests to controllers
---------------------------------------------
*/

const express = require("express");

const router = express.Router();

const studentController = require("../controllers/studentController");



// ---------------------------------------------
// GET /students
//
// Purpose:
// Return all students from database.
// ---------------------------------------------

router.get("/", studentController.getAllStudents);



// Export router

module.exports = router;

