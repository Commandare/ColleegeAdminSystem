/*
--------------------------------------------------------------------------
File: instructorController.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Handles all instructor-related business logic for the application.

Responsibilities:
- Receive HTTP requests from instructor routes.
- Validate incoming request data.
- Execute database queries.
- Return JSON responses.
- Handle database and application errors.

Controller Functions:
- getInstructors()
- getInstructorById()
- createInstructor()
- updateInstructor()
- deleteInstructor()

This controller serves as the middle layer between the
application routes and the database.
--------------------------------------------------------------------------
*/

const db = require("../database");

/*
--------------------------------------------------------------------------
GET All Instructors
--------------------------------------------------------------------------

Purpose:
Retrieve every instructor currently stored in the database.

Business Question:
"What instructors currently teach at the college?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    InstructorID,
    Name,
    Department
FROM Instructors;

HTTP Method:
GET

Endpoint:
/instructors

Returns:
JSON array containing instructor records.
--------------------------------------------------------------------------
*/
const getInstructors = (req, res) => {

    const sql =
        "SELECT InstructorID, Name, Department " +
        "FROM Instructors;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve instructors.",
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
GET Instructor By ID
--------------------------------------------------------------------------

Purpose:
Retrieve one instructor using the InstructorID.

Business Question:
"What information is stored for a specific instructor?"

Database Operation:
SELECT

SQL Equivalent:

SELECT
    InstructorID,
    Name,
    Department
FROM Instructors
WHERE InstructorID = ?;

HTTP Method:
GET

Endpoint:
/instructors/:id

Returns:
JSON object containing one instructor.
--------------------------------------------------------------------------
*/
const getInstructorById = (req, res) => {

    const instructorID = req.params.id;

    const sql =
        "SELECT InstructorID, Name, Department " +
        "FROM Instructors " +
        "WHERE InstructorID = ?;";

    db.get(sql, [instructorID], (err, row) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve instructor.",
                error: err.message
            });

        }

        if (!row) {

            return res.status(404).json({
                success: false,
                message: "Instructor not found."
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
CREATE Instructor
--------------------------------------------------------------------------

Purpose:
Add a new instructor to the system.

Business Question:
"How do we add a new instructor?"

Database Operation:
INSERT

SQL Equivalent:

INSERT INTO Instructors
(
    Name,
    Department
)
VALUES
(
    ?,
    ?
);

HTTP Method:
POST

Endpoint:
/instructors
--------------------------------------------------------------------------
*/
const createInstructor = (req, res) => {

    const {
        Name,
        Department
    } = req.body;

    /*
    --------------------------------------------------------------------------
    Validate Required Fields
    --------------------------------------------------------------------------
    */

    if (!Name || !Department) {

        return res.status(400).json({
            success: false,
            message: "Instructor name and department are required."
        });

    }

    const sql =
        "INSERT INTO Instructors " +
        "(Name, Department) " +
        "VALUES (?, ?);";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.run() executes INSERT statements.

    The SQL placeholders (?) are replaced with the supplied
    values to help protect against SQL injection.
    --------------------------------------------------------------------------
    */

    db.run(
        sql,
        [
            Name,
            Department
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to create instructor.",
                    error: err.message
                });

            }

            res.status(201).json({
                success: true,
                message: "Instructor created successfully.",
                InstructorID: this.lastID
            });

        }

    );

};

/*
--------------------------------------------------------------------------
UPDATE Instructor
--------------------------------------------------------------------------

Purpose:
Update an existing instructor.

Business Question:
"How do we update instructor information?"

Database Operation:
UPDATE

SQL Equivalent:

UPDATE Instructors
SET
    Name = ?,
    Department = ?
WHERE InstructorID = ?;

HTTP Method:
PUT

Endpoint:
/instructors/:id
--------------------------------------------------------------------------
*/
const updateInstructor = (req, res) => {

    const instructorID = req.params.id;

    const {
        Name,
        Department
    } = req.body;

    if (!Name || !Department) {

        return res.status(400).json({
            success: false,
            message: "Instructor name and department are required."
        });

    }

    const sql =
        "UPDATE Instructors " +
        "SET Name = ?, Department = ? " +
        "WHERE InstructorID = ?;";

    db.run(
        sql,
        [
            Name,
            Department,
            instructorID
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to update instructor.",
                    error: err.message
                });

            }

            if (this.changes === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Instructor not found."
                });

            }

            res.status(200).json({
                success: true,
                message: "Instructor updated successfully."
            });

        }

    );

};

/*
--------------------------------------------------------------------------
DELETE Instructor
--------------------------------------------------------------------------

Purpose:
Remove an instructor from the database.

Business Question:
"How do we remove an instructor from the system?"

Database Operation:
DELETE

SQL Equivalent:

DELETE
FROM Instructors
WHERE InstructorID = ?;

HTTP Method:
DELETE

Endpoint:
/instructors/:id
--------------------------------------------------------------------------
*/
const deleteInstructor = (req, res) => {

    const instructorID = req.params.id;

    const sql =
        "DELETE FROM Instructors " +
        "WHERE InstructorID = ?;";

    db.run(sql, [instructorID], function (err) {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete instructor.",
                error: err.message
            });

        }

        if (this.changes === 0) {

            return res.status(404).json({
                success: false,
                message: "Instructor not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Instructor deleted successfully."
        });

    });

};

/*
--------------------------------------------------------------------------
Export Controller Functions
--------------------------------------------------------------------------

Exports each controller function so it can be used by
the instructor routes.
--------------------------------------------------------------------------
*/

module.exports = {
    getInstructors,
    getInstructorById,
    createInstructor,
    updateInstructor,
    deleteInstructor
};