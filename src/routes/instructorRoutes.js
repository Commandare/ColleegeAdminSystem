/*
--------------------------------------------------------------------------
File: instructorRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Defines all HTTP routes related to instructors.

Status:
Placeholder for Sprint 4.

--------------------------------------------------------------------------
*/

const express = require("express");

const router = express.Router();

const instructorController = require("../controllers/instructorController");

/*
--------------------------------------------------------------------------
GET /instructors
--------------------------------------------------------------------------
*/
router.get("/", instructorController.getInstructors);

module.exports = router;