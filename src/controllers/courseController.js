/*
--------------------------------------------------------------------------
File: courseController.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Handles all course-related business logic for the application.

Responsibilities:
- Receive HTTP requests from course routes.
- Validate incoming request data.
- Execute database queries.
- Return JSON responses.
- Handle database and application errors.

Controller Functions:
- getCourses()
- getCourseById()
- createCourse()
- updateCourse()
- deleteCourse()

This controller serves as the middle layer between the
application routes and the database.
--------------------------------------------------------------------------
*/

const db = require("../database");

/*
--------------------------------------------------------------------------
GET All Courses
--------------------------------------------------------------------------

Purpose:
Retrieve every course currently stored in the database.

Business Question:
"What courses are currently offered?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    CourseID,
    CourseName,
    Credits
FROM Courses;

HTTP Method:
GET

Endpoint:
/courses

Returns:
JSON array containing course records.
--------------------------------------------------------------------------
*/
const getCourses = (req, res) => {

    const sql =
        "SELECT CourseID, CourseName, Credits " +
        "FROM Courses;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve courses.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            count: rows.length,
            data: rows
        });

    });

};

/*
--------------------------------------------------------------------------
GET Course By ID
--------------------------------------------------------------------------

Purpose:
Retrieve one course using the CourseID.

Business Question:
"What information is stored for a specific course?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    CourseID,
    CourseName,
    Credits
FROM Courses
WHERE CourseID = ?;

HTTP Method:
GET

Endpoint:
/courses/:id

Returns:
JSON object containing one course.
--------------------------------------------------------------------------
*/
const getCourseById = (req, res) => {

    const courseID = req.params.id;

    const sql =
        "SELECT CourseID, CourseName, Credits " +
        "FROM Courses " +
        "WHERE CourseID = ?;";

    db.get(sql, [courseID], (err, row) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve course.",
                error: err.message
            });

        }

        if (!row) {

            return res.status(404).json({
                success: false,
                message: "Course not found."
            });

        }

        res.status(200).json({
            success: true,
            data: row
        });

    });

};

/*
--------------------------------------------------------------------------
CREATE Course
--------------------------------------------------------------------------

Purpose:
Add a new course to the system.

Business Question:
"How do we create a new course offering?"

Database Operation:
INSERT

SQL Equivalent:

INSERT INTO Courses
(
    CourseName,
    Credits
)
VALUES
(
    ?,
    ?
);

HTTP Method:
POST

Endpoint:
/courses
--------------------------------------------------------------------------
*/
const createCourse = (req, res) => {

    const {
        CourseName,
        Credits
    } = req.body;

    if (!CourseName || Credits === undefined) {

        return res.status(400).json({
            success: false,
            message: "Course name and credits are required."
        });

    }

    const sql =
        "INSERT INTO Courses " +
        "(CourseName, Credits) " +
        "VALUES (?, ?);";

    db.run(
        sql,
        [
            CourseName,
            Credits
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to create course.",
                    error: err.message
                });

            }

            res.status(201).json({
                success: true,
                message: "Course created successfully.",
                CourseID: this.lastID
            });

        }
    );
    /*
--------------------------------------------------------------------------
Validate Required Fields

CourseName and Credits are required.

Credits must be greater than zero.
--------------------------------------------------------------------------
*/

if (!CourseName || Credits === undefined) {

    return res.status(400).json({
        success: false,
        message: "Course name and credits are required."
    });

}

if (Credits <= 0) {

    return res.status(400).json({
        success: false,
        message: "Credits must be greater than zero."
    });

}

};

/*
--------------------------------------------------------------------------
UPDATE Course
--------------------------------------------------------------------------

Purpose:
Update an existing course.

Business Question:
"How do we modify course information?"

Database Operation:
UPDATE

SQL Equivalent:

UPDATE Courses
SET
    CourseName = ?,
    Credits = ?
WHERE CourseID = ?;

HTTP Method:
PUT

Endpoint:
/courses/:id
--------------------------------------------------------------------------
*/
const updateCourse = (req, res) => {

    const courseID = req.params.id;

    const {
        CourseName,
        Credits
    } = req.body;

    if (!CourseName || Credits === undefined) {

        return res.status(400).json({
            success: false,
            message: "Course name and credits are required."
        });

    }

    const sql =
        "UPDATE Courses " +
        "SET CourseName = ?, Credits = ? " +
        "WHERE CourseID = ?;";

    db.run(
        sql,
        [
            CourseName,
            Credits,
            courseID
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to update course.",
                    error: err.message
                });

            }

            if (this.changes === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Course not found."
                });

            }

            res.status(200).json({
                success: true,
                message: "Course updated successfully."
            });

        }
    );

    /*
--------------------------------------------------------------------------
Validate Required Fields

CourseName and Credits are required.

Credits must be greater than zero.
--------------------------------------------------------------------------
*/

if (!CourseName || Credits === undefined) {

    return res.status(400).json({
        success: false,
        message: "Course name and credits are required."
    });

}

if (Credits <= 0) {

    return res.status(400).json({
        success: false,
        message: "Credits must be greater than zero."
    });

}

};

/*
--------------------------------------------------------------------------
DELETE Course
--------------------------------------------------------------------------

Purpose:
Remove a course from the database.

Business Question:
"How do we remove a course from the course catalog?"

Database Operation:
DELETE

SQL Equivalent:

DELETE
FROM Courses
WHERE CourseID = ?;

HTTP Method:
DELETE

Endpoint:
/courses/:id
--------------------------------------------------------------------------
*/
const deleteCourse = (req, res) => {

    const courseID = req.params.id;

    const sql =
        "DELETE FROM Courses " +
        "WHERE CourseID = ?;";

    db.run(sql, [courseID], function (err) {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete course.",
                error: err.message
            });

        }

        if (this.changes === 0) {

            return res.status(404).json({
                success: false,
                message: "Course not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Course deleted successfully."
        });

    });

};

/*
--------------------------------------------------------------------------
Export Controller Functions
--------------------------------------------------------------------------

Exports each controller function so it can be used by
the course routes.
--------------------------------------------------------------------------
*/

module.exports = {
    getCourses,
    getCourseById,
    createCourse,
    updateCourse,
    deleteCourse
};