/*
--------------------------------------------------------------------------
File: studentController.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Handles all student-related business logic for the application.

Responsibilities:
- Receive HTTP requests from student routes.
- Validate incoming request data.
- Execute database queries.
- Return JSON responses.
- Handle database and application errors.

Controller Functions:
- getStudents()
- getStudentById()
- createStudent()
- updateStudent()
- deleteStudent()

This controller serves as the middle layer between the
application routes and the database.
--------------------------------------------------------------------------
*/

const db = require("../database");

/*
--------------------------------------------------------------------------
GET All Students
--------------------------------------------------------------------------

Purpose:
Retrieve every student currently stored in the database.

Business Question:
"What students are currently registered?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    StudentID,
    FirstName,
    LastName,
    Email,
    Major
FROM Students;

HTTP Method:
GET

Endpoint:
/students

Returns:
JSON array containing student records.
--------------------------------------------------------------------------
*/
const getStudents = (req, res) => {

    const sql =
        "SELECT StudentID, FirstName, LastName, Email, Major " +
        "FROM Students;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve students.",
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
GET Student By ID
--------------------------------------------------------------------------

Purpose:
Retrieve one student using the StudentID.

Business Question:
"What information is stored for a specific student?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    StudentID,
    FirstName,
    LastName,
    Email,
    Major
FROM Students
WHERE StudentID = ?;

HTTP Method:
GET

Endpoint:
/students/:id
--------------------------------------------------------------------------
*/
const getStudentById = (req, res) => {

    const studentID = req.params.id;

    const sql =
        "SELECT StudentID, FirstName, LastName, Email, Major " +
        "FROM Students " +
        "WHERE StudentID = ?;";

    db.get(sql, [studentID], (err, row) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve student.",
                error: err.message
            });

        }

        if (!row) {

            return res.status(404).json({
                success: false,
                message: "Student not found."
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
CREATE Student
--------------------------------------------------------------------------

Purpose:
Add a new student to the system.

Business Question:
"How do we register a new student?"

Database Operation:
INSERT

HTTP Method:
POST

Endpoint:
/students
--------------------------------------------------------------------------
*/
const createStudent = (req, res) => {

    const {
        FirstName,
        LastName,
        Email,
        Major
    } = req.body;

    if (!FirstName || !LastName || !Email || !Major) {

        return res.status(400).json({
            success: false,
            message: "All student fields are required."
        });

    }

    const sql =
        "INSERT INTO Students " +
        "(FirstName, LastName, Email, Major) " +
        "VALUES (?, ?, ?, ?);";

    db.run(
        sql,
        [
            FirstName,
            LastName,
            Email,
            Major
        ],
        function (err) {
A

                return res.status(500).json({
                    success: false,
                    message: "Unable to create student.",
                    error: err.message
                });

            }

            res.status(201).json({
                success: true,
                message: "Student created successfully.",
                StudentID: this.lastID
            });

        }
    );

};

/*
--------------------------------------------------------------------------
UPDATE Student
--------------------------------------------------------------------------

Purpose:
Update an existing student's information.

Business Question:
"How do we modify student information?"

Database Operation:
UPDATE

HTTP Method:
PUT

Endpoint:
/students/:id
--------------------------------------------------------------------------
*/
const updateStudent = (req, res) => {

    const studentID = req.params.id;

    const {
        FirstName,
        LastName,
        Email,
        Major
    } = req.body;

    const sql =
        "UPDATE Students " +
        "SET FirstName = ?, LastName = ?, Email = ?, Major = ? " +
        "WHERE StudentID = ?;";

    db.run(
        sql,
        [
            FirstName,
            LastName,
            Email,
            Major,
            studentID
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to update student.",
                    error: err.message
                });

            }

            if (this.changes === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Student not found."
                });

            }

            res.status(200).json({
                success: true,
                message: "Student updated successfully."
            });

        }
    );

};

/*
--------------------------------------------------------------------------
DELETE Student
--------------------------------------------------------------------------

Purpose:
Remove a student from the database.

Business Question:
"How do we remove a student from the system?"

Database Operation:
DELETE

HTTP Method:
DELETE

Endpoint:
/students/:id
--------------------------------------------------------------------------
*/
const deleteStudent = (req, res) => {

    const studentID = req.params.id;

    const sql =
        "DELETE FROM Students " +
        "WHERE StudentID = ?;";

    db.run(sql, [studentID], function (err) {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete student.",
                error: err.message
            });

        }

        if (this.changes === 0) {

            return res.status(404).json({
                success: false,
                message: "Student not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Student deleted successfully."
        });

    });

};

/*
--------------------------------------------------------------------------
Export Controller Functions
--------------------------------------------------------------------------
*/

module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};