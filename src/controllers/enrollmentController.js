const db = require("../database");

/*
GET All Enrollments
*/
const getEnrollments = (req, res) => {

    const sql =
        "SELECT EnrollmentID, StudentID, CourseID, Semester, Grade " +
        "FROM Enrollments;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve enrollments.",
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
GET Enrollment By ID
*/
const getEnrollmentById = (req, res) => {

    const enrollmentID = req.params.id;

    const sql =
        "SELECT EnrollmentID, StudentID, CourseID, Semester, Grade " +
        "FROM Enrollments " +
        "WHERE EnrollmentID = ?;";

    db.get(sql, [enrollmentID], (err, row) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to retrieve enrollment.",
                error: err.message
            });

        }

        if (!row) {

            return res.status(404).json({
                success: false,
                message: "Enrollment not found."
            });

        }

        res.status(200).json({
            success: true,
            data: row
        });

    });

};


/*
CREATE Enrollment
*/
const createEnrollment = (req, res) => {

    const {
        StudentID,
        CourseID,
        Semester,
        Grade
    } = req.body;

    if (!StudentID || !CourseID || !Semester) {

        return res.status(400).json({
            success: false,
            message: "StudentID, CourseID, and Semester are required."
        });

    }

    const sql =
        "INSERT INTO Enrollments " +
        "(StudentID, CourseID, Semester, Grade) " +
        "VALUES (?, ?, ?, ?);";

    db.run(
        sql,
        [
            StudentID,
            CourseID,
            Semester,
            Grade
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to create enrollment.",
                    error: err.message
                });

            }

            res.status(201).json({
                success: true,
                message: "Enrollment created successfully.",
                EnrollmentID: this.lastID
            });

        }
    );

};

/*
UPDATE Enrollment
*/
const updateEnrollment = (req, res) => {

    const enrollmentID = req.params.id;

    const {
        StudentID,
        CourseID,
        Semester,
        Grade
    } = req.body;

    const sql =
        "UPDATE Enrollments " +
        "SET StudentID = ?, CourseID = ?, Semester = ?, Grade = ? " +
        "WHERE EnrollmentID = ?;";

    db.run(
        sql,
        [
            StudentID,
            CourseID,
            Semester,
            Grade,
            enrollmentID
        ],
        function (err) {

            if (err) {

                return res.status(500).json({
                    success: false,
                    message: "Unable to update enrollment.",
                    error: err.message
                });

            }

            if (this.changes === 0) {

                return res.status(404).json({
                    success: false,
                    message: "Enrollment not found."
                });

            }

            res.status(200).json({
                success: true,
                message: "Enrollment updated successfully."
            });

        }
    );

};

/*
DELETE Enrollment
*/
const deleteEnrollment = (req, res) => {

    const enrollmentID = req.params.id;

    const sql =
        "DELETE FROM Enrollments " +
        "WHERE EnrollmentID = ?;";

    db.run(sql, [enrollmentID], function (err) {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to delete enrollment.",
                error: err.message
            });

        }

        if (this.changes === 0) {

            return res.status(404).json({
                success: false,
                message: "Enrollment not found."
            });

        }

        res.status(200).json({
            success: true,
            message: "Enrollment deleted successfully."
        });

    });

};

module.exports = {
    getEnrollments,
    getEnrollmentById,
    createEnrollment,
    updateEnrollment,
    deleteEnrollment
};