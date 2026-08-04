/*
--------------------------------------------------------------------------
File: reportRoutes.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Defines all HTTP routes related to administrative reports.

Description:
Report routes connect report URLs to functions inside
reportController.js.

This file does NOT:
- Access the database
- Execute SQL queries
- Format report data
- Contain business logic

Those responsibilities belong to the Report Controller.
Current Endpoints:

GET /reports/students/:id/schedule
GET /reports/courses/:id/roster
GET /reports/enrollment/course-totals
GET /reports/enrollment/semester-totals

Future Endpoints:

GET /reports/students/by-major
GET /reports/courses/without-students
GET /reports/grades/course-averages
--------------------------------------------------------------------------
*/

const express = require("express");

const router = express.Router();

const reportController = require("../controllers/reportController");

/*
--------------------------------------------------------------------------
GET /reports/students/:id/schedule
--------------------------------------------------------------------------

Purpose:
Retrieve a student's courses, semesters, credits, and grades.

Example:
GET http://localhost:3000/reports/students/1/schedule
--------------------------------------------------------------------------
*/

router.get(
    "/students/:id/schedule",
    reportController.getStudentSchedule
);
/*
--------------------------------------------------------------------------
GET /reports/courses/:id/roster
--------------------------------------------------------------------------

Purpose:
Retrieve every student enrolled in a specific course.

Example:
GET http://localhost:3000/reports/courses/102/roster
--------------------------------------------------------------------------
*/

router.get(
    "/courses/:id/roster",
    reportController.getCourseRoster
);

/*
--------------------------------------------------------------------------
GET /reports/enrollment/course-totals
--------------------------------------------------------------------------

Purpose:
Retrieve the number of enrollment records associated
with every course.

Example:
GET http://localhost:3000/reports/enrollment/course-totals
--------------------------------------------------------------------------
*/

router.get(
    "/enrollment/course-totals",
    reportController.getCourseEnrollmentTotals
);


/*
--------------------------------------------------------------------------
GET /reports/enrollment/semester-totals
--------------------------------------------------------------------------

Purpose:
Retrieve the number of enrollment records associated
with each semester.

Example:
GET http://localhost:3000/reports/enrollment/semester-totals
--------------------------------------------------------------------------
*/

router.get(
    "/enrollment/semester-totals",
    reportController.getSemesterEnrollmentTotals
);

/*
--------------------------------------------------------------------------
GET /reports/students/by-major
--------------------------------------------------------------------------

Purpose:
Retrieve the number of students associated with each major.

Example:
GET http://localhost:3000/reports/students/by-major
--------------------------------------------------------------------------
*/

router.get(
    "/students/by-major",
    reportController.getStudentsByMajor
);

/*
--------------------------------------------------------------------------
GET /reports/courses/without-students
--------------------------------------------------------------------------

Purpose:
Retrieve courses that currently have no enrollment records.

Example:
GET http://localhost:3000/reports/courses/without-students
--------------------------------------------------------------------------
*/

router.get(
    "/courses/without-students",
    reportController.getCoursesWithoutStudents
);

/*
--------------------------------------------------------------------------
GET /reports/grades/course-averages
--------------------------------------------------------------------------

Purpose:
Retrieve the average recorded grade for each course.

Example:
GET http://localhost:3000/reports/grades/course-averages
--------------------------------------------------------------------------
*/

router.get(
    "/grades/course-averages",
    reportController.getAverageGradesByCourse
);

/*
--------------------------------------------------------------------------
Export Router
--------------------------------------------------------------------------
*/

module.exports = router;