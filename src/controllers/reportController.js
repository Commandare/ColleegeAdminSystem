/*
--------------------------------------------------------------------------
File: reportController.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Handles business reports used by college administrators.

Responsibilities:
- Receive report requests from report routes.
- Execute SQL queries involving multiple tables.
- Translate database records into useful business information.
- Return report results as JSON.
- Handle missing records and database errors.

Current Reports:
- getStudentSchedule()
- getCourseRoster()
- getCourseEnrollmentTotals()

Future Reports:
- getSemesterEnrollmentTotals()
- getStudentsByMajor()
- getCoursesWithoutStudents()
- getAverageGradesByCourse()

This controller differs from standard CRUD controllers because
its purpose is to answer business questions using related data.
--------------------------------------------------------------------------
*/

const db = require("../database");

/*
--------------------------------------------------------------------------
GET Student Schedule
--------------------------------------------------------------------------

Purpose:
Retrieve a student's course schedule and recorded grades.

Business Question:
"What courses is this student enrolled in?"

Database Operation:
SELECT with INNER JOIN

Tables Used:
- Students
- Enrollments
- Courses

SQL Equivalent:

SELECT
    s.StudentID,
    s.FirstName,
    s.LastName,
    s.Major,
    c.CourseID,
    c.CourseName,
    c.Credits,
    e.Semester,
    e.Grade
FROM Students s
INNER JOIN Enrollments e
    ON s.StudentID = e.StudentID
INNER JOIN Courses c
    ON e.CourseID = c.CourseID
WHERE s.StudentID = ?
ORDER BY
    e.Semester,
    c.CourseName;

HTTP Method:
GET

Endpoint:
/reports/students/:id/schedule

Returns:
Student information and an array containing the student's courses.
--------------------------------------------------------------------------
*/
const getStudentSchedule = (req, res) => {

    /*
    --------------------------------------------------------------------------
    Retrieve Student ID

    The StudentID comes from the :id section of the URL.

    Example:

    /reports/students/1/schedule

    req.params.id contains the value 1.
    --------------------------------------------------------------------------
    */

    const studentID = req.params.id;

    /*
    --------------------------------------------------------------------------
    Validate Student ID

    A valid StudentID must contain a positive whole number.
    --------------------------------------------------------------------------
    */

    if (
        !studentID ||
        Number.isNaN(Number(studentID)) ||
        Number(studentID) <= 0 ||
        !Number.isInteger(Number(studentID))
    ) {

        return res.status(400).json({
            success: false,
            message: "A valid StudentID is required."
        });

    }

    /*
    --------------------------------------------------------------------------
    SQL Query

    INNER JOIN combines related information from three tables.

    Students provides:
    - Student name
    - Major

    Enrollments provides:
    - Semester
    - Grade

    Courses provides:
    - Course name
    - Credits

    Only records belonging to the requested StudentID are returned.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "s.StudentID, " +
        "s.FirstName, " +
        "s.LastName, " +
        "s.Major, " +
        "c.CourseID, " +
        "c.CourseName, " +
        "c.Credits, " +
        "e.Semester, " +
        "e.Grade " +
        "FROM Students s " +
        "INNER JOIN Enrollments e " +
        "ON s.StudentID = e.StudentID " +
        "INNER JOIN Courses c " +
        "ON e.CourseID = c.CourseID " +
        "WHERE s.StudentID = ? " +
        "ORDER BY e.Semester, c.CourseName;";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.all() is used because one student may have multiple
    enrollment records and therefore multiple courses.
    --------------------------------------------------------------------------
    */

    db.all(sql, [studentID], (err, rows) => {

        /*
        ----------------------------------------------------------------------
        Database Error
        ----------------------------------------------------------------------
        */

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate the student schedule.",
                error: err.message
            });

        }

        /*
        ----------------------------------------------------------------------
        Student or Schedule Not Found

        An empty array means the query did not find any joined records.

        The student may not exist, or the student may exist without
        having any enrollment records.
        ----------------------------------------------------------------------
        */

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No schedule was found for this student."
            });

        }

        /*
        ----------------------------------------------------------------------
        Format Student Information

        Student information is repeated in every SQL result because
        every course belongs to the same student.

        The first row is used to create one student object.
        ----------------------------------------------------------------------
        */

        const student = {
            StudentID: rows[0].StudentID,
            FirstName: rows[0].FirstName,
            LastName: rows[0].LastName,
            Major: rows[0].Major
        };

        /*
        ----------------------------------------------------------------------
        Format Schedule

        map() creates a new array containing only the course,
        semester, credit, and grade information needed by the report.
        ----------------------------------------------------------------------
        */

        const schedule = rows.map((row) => ({
            CourseID: row.CourseID,
            CourseName: row.CourseName,
            Credits: row.Credits,
            Semester: row.Semester,
            Grade: row.Grade
        }));

        /*
        ----------------------------------------------------------------------
        Calculate Total Credits

        reduce() adds the credit value from every course in the schedule.
        ----------------------------------------------------------------------
        */

        const totalCredits = schedule.reduce(
            (total, course) => total + course.Credits,
            0
        );

        /*
        ----------------------------------------------------------------------
        Success Response
        ----------------------------------------------------------------------
        */

        res.status(200).json({
            success: true,
            student,
            courseCount: schedule.length,
            totalCredits,
            schedule
        });

    });

};

/*
--------------------------------------------------------------------------
GET Course Roster
--------------------------------------------------------------------------

Purpose:
Retrieve every student enrolled in a specific course.

Business Question:
"Which students are enrolled in this course?"

Database Operation:
SELECT with INNER JOIN

Tables Used:
- Courses
- Enrollments
- Students

SQL Equivalent:

SELECT
    c.CourseID,
    c.CourseName,
    c.Credits,
    s.StudentID,
    s.FirstName,
    s.LastName,
    s.Email,
    s.Major,
    e.Semester,
    e.Grade
FROM Courses c
INNER JOIN Enrollments e
    ON c.CourseID = e.CourseID
INNER JOIN Students s
    ON e.StudentID = s.StudentID
WHERE c.CourseID = ?
ORDER BY
    e.Semester,
    s.LastName,
    s.FirstName;

HTTP Method:
GET

Endpoint:
/reports/courses/:id/roster

Returns:
Course information and an array of enrolled students.
--------------------------------------------------------------------------
*/
const getCourseRoster = (req, res) => {

    /*
    --------------------------------------------------------------------------
    Retrieve Course ID

    The CourseID comes from the :id section of the URL.

    Example:

    /reports/courses/102/roster

    req.params.id contains the value 102.
    --------------------------------------------------------------------------
    */

    const courseID = req.params.id;

    /*
    --------------------------------------------------------------------------
    Validate Course ID

    A valid CourseID must contain a positive whole number.
    --------------------------------------------------------------------------
    */

    if (
        !courseID ||
        Number.isNaN(Number(courseID)) ||
        Number(courseID) <= 0 ||
        !Number.isInteger(Number(courseID))
    ) {

        return res.status(400).json({
            success: false,
            message: "A valid CourseID is required."
        });

    }

    /*
    --------------------------------------------------------------------------
    SQL Query

    INNER JOIN combines related information from three tables.

    Courses provides:
    - Course name
    - Credit value

    Enrollments provides:
    - Semester
    - Grade

    Students provides:
    - Student name
    - Email
    - Major

    Only enrollment records belonging to the requested CourseID
    are returned.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "c.CourseID, " +
        "c.CourseName, " +
        "c.Credits, " +
        "s.StudentID, " +
        "s.FirstName, " +
        "s.LastName, " +
        "s.Email, " +
        "s.Major, " +
        "e.Semester, " +
        "e.Grade " +
        "FROM Courses c " +
        "INNER JOIN Enrollments e " +
        "ON c.CourseID = e.CourseID " +
        "INNER JOIN Students s " +
        "ON e.StudentID = s.StudentID " +
        "WHERE c.CourseID = ? " +
        "ORDER BY e.Semester, s.LastName, s.FirstName;";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.all() is used because one course may contain multiple students.
    --------------------------------------------------------------------------
    */

    db.all(sql, [courseID], (err, rows) => {

        /*
        ----------------------------------------------------------------------
        Database Error
        ----------------------------------------------------------------------
        */

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate the course roster.",
                error: err.message
            });

        }

        /*
        ----------------------------------------------------------------------
        Course or Roster Not Found

        An empty array means the query did not find any joined records.

        The course may not exist, or the course may exist without
        having any enrolled students.
        ----------------------------------------------------------------------
        */

        if (rows.length === 0) {

            return res.status(404).json({
                success: false,
                message: "No roster was found for this course."
            });

        }

        /*
        ----------------------------------------------------------------------
        Format Course Information

        Course information is repeated in every SQL result because
        every student belongs to the same requested course.

        The first row is used to create one course object.
        ----------------------------------------------------------------------
        */

        const course = {
            CourseID: rows[0].CourseID,
            CourseName: rows[0].CourseName,
            Credits: rows[0].Credits
        };

        /*
        ----------------------------------------------------------------------
        Format Roster

        map() creates a new array containing only the student,
        semester, and grade information needed by the report.
        ----------------------------------------------------------------------
        */

        const roster = rows.map((row) => ({
            StudentID: row.StudentID,
            FirstName: row.FirstName,
            LastName: row.LastName,
            Email: row.Email,
            Major: row.Major,
            Semester: row.Semester,
            Grade: row.Grade
        }));

        /*
        ----------------------------------------------------------------------
        Success Response
        ----------------------------------------------------------------------
        */

        res.status(200).json({
            success: true,
            course,
            studentCount: roster.length,
            roster
        });

    });

};

/*
--------------------------------------------------------------------------
GET Course Enrollment Totals
--------------------------------------------------------------------------

Purpose:
Count the number of enrollment records associated with each course.

Business Question:
"How many students are enrolled in each course?"

Database Operation:
SELECT with LEFT JOIN, COUNT, and GROUP BY

Tables Used:
- Courses
- Enrollments

SQL Equivalent:

SELECT
    c.CourseID,
    c.CourseName,
    c.Credits,
    COUNT(e.EnrollmentID) AS EnrollmentTotal
FROM Courses c
LEFT JOIN Enrollments e
    ON c.CourseID = e.CourseID
GROUP BY
    c.CourseID,
    c.CourseName,
    c.Credits
ORDER BY
    EnrollmentTotal DESC,
    c.CourseName;

HTTP Method:
GET

Endpoint:
/reports/enrollment/course-totals

Returns:
An array containing every course and its enrollment total.
--------------------------------------------------------------------------
*/
const getCourseEnrollmentTotals = (req, res) => {

    /*
    --------------------------------------------------------------------------
    SQL Query

    LEFT JOIN keeps courses that have no enrollment records.

    GROUP BY creates one result group for each course.

    COUNT() calculates the number of enrollment records
    associated with each course.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "c.CourseID, " +
        "c.CourseName, " +
        "c.Credits, " +
        "COUNT(e.EnrollmentID) AS EnrollmentTotal " +
        "FROM Courses c " +
        "LEFT JOIN Enrollments e " +
        "ON c.CourseID = e.CourseID " +
        "GROUP BY c.CourseID, c.CourseName, c.Credits " +
        "ORDER BY EnrollmentTotal DESC, c.CourseName;";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.all() is used because this report returns multiple courses.
    --------------------------------------------------------------------------
    */

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate course enrollment totals.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            courseCount: rows.length,
            data: rows
        });

    });

};

/*
--------------------------------------------------------------------------
GET Semester Enrollment Totals
--------------------------------------------------------------------------

Purpose:
Count the number of enrollment records associated with each semester.

Business Question:
"How many course registrations occurred during each semester?"

Database Operation:
SELECT with COUNT and GROUP BY

Table Used:
- Enrollments

SQL Equivalent:

SELECT
    Semester,
    COUNT(EnrollmentID) AS EnrollmentTotal
FROM Enrollments
GROUP BY Semester
ORDER BY Semester;

HTTP Method:
GET

Endpoint:
/reports/enrollment/semester-totals

Returns:
An array containing each semester and its enrollment total.
--------------------------------------------------------------------------
*/
const getSemesterEnrollmentTotals = (req, res) => {

    /*
    --------------------------------------------------------------------------
    SQL Query

    GROUP BY creates one group for each unique semester.

    COUNT() calculates the number of enrollment records
    inside each semester group.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "Semester, " +
        "COUNT(EnrollmentID) AS EnrollmentTotal " +
        "FROM Enrollments " +
        "GROUP BY Semester " +
        "ORDER BY Semester;";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.all() is used because this report may return
    multiple semester records.
    --------------------------------------------------------------------------
    */

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate semester enrollment totals.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            semesterCount: rows.length,
            data: rows
        });

    });

};
/*
--------------------------------------------------------------------------
GET Students by Major
--------------------------------------------------------------------------

Purpose:
Count the number of students associated with each major.

Business Question:
"How many students are enrolled in each major?"

Database Operation:
SELECT with COUNT and GROUP BY

Table Used:
- Students

SQL Equivalent:

SELECT
    Major,
    COUNT(StudentID) AS StudentTotal
FROM Students
GROUP BY Major
ORDER BY StudentTotal DESC, Major;

HTTP Method:
GET

Endpoint:
/reports/students/by-major

Returns:
An array containing each major and its student total.
--------------------------------------------------------------------------
*/
const getStudentsByMajor = (req, res) => {

    /*
    --------------------------------------------------------------------------
    SQL Query

    GROUP BY creates one group for each unique major.

    COUNT() calculates the number of student records
    inside each major group.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "Major, " +
        "COUNT(StudentID) AS StudentTotal " +
        "FROM Students " +
        "GROUP BY Major " +
        "ORDER BY StudentTotal DESC, Major;";

    /*
    --------------------------------------------------------------------------
    Execute SQL Query

    db.all() is used because this report may return
    multiple major records.
    --------------------------------------------------------------------------
    */

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate students by major report.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            majorCount: rows.length,
            data: rows
        });

    });

};

/*
--------------------------------------------------------------------------
GET Courses Without Students
--------------------------------------------------------------------------

Purpose:
Retrieve courses that do not currently have any enrollment records.

Business Question:
"Which courses currently have no students enrolled?"

Database Operation:
SELECT with LEFT JOIN and NULL filtering

Tables Used:
- Courses
- Enrollments

SQL Equivalent:

SELECT
    c.CourseID,
    c.CourseName,
    c.Credits
FROM Courses c
LEFT JOIN Enrollments e
    ON c.CourseID = e.CourseID
WHERE e.EnrollmentID IS NULL
ORDER BY c.CourseName;

HTTP Method:
GET

Endpoint:
/reports/courses/without-students

Returns:
An array containing courses with no enrollment records.
--------------------------------------------------------------------------
*/
const getCoursesWithoutStudents = (req, res) => {

    /*
    --------------------------------------------------------------------------
    SQL Query

    LEFT JOIN keeps every course.

    Courses without matching enrollment records receive NULL
    values for the Enrollments table columns.

    WHERE e.EnrollmentID IS NULL keeps only those unmatched courses.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "c.CourseID, " +
        "c.CourseName, " +
        "c.Credits " +
        "FROM Courses c " +
        "LEFT JOIN Enrollments e " +
        "ON c.CourseID = e.CourseID " +
        "WHERE e.EnrollmentID IS NULL " +
        "ORDER BY c.CourseName;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate courses without students report.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            courseCount: rows.length,
            data: rows
        });

    });

};

/*
--------------------------------------------------------------------------
GET Average Grades by Course
--------------------------------------------------------------------------

Purpose:
Calculate the average recorded grade for each course.

Business Question:
"What is the average student grade for each course?"

Database Operation:
SELECT with LEFT JOIN, AVG, GROUP BY, and ROUND

Tables Used:
- Courses
- Enrollments

SQL Equivalent:

SELECT
    c.CourseID,
    c.CourseName,
    c.Credits,
    ROUND(AVG(e.Grade), 2) AS AverageGrade,
    COUNT(e.EnrollmentID) AS EnrollmentTotal
FROM Courses c
LEFT JOIN Enrollments e
    ON c.CourseID = e.CourseID
GROUP BY
    c.CourseID,
    c.CourseName,
    c.Credits
ORDER BY
    AverageGrade DESC,
    c.CourseName;

HTTP Method:
GET

Endpoint:
/reports/grades/course-averages

Returns:
Each course, its enrollment total, and its average recorded grade.
--------------------------------------------------------------------------
*/
const getAverageGradesByCourse = (req, res) => {

    /*
    --------------------------------------------------------------------------
    SQL Query

    AVG() calculates the mean grade for each course.

    ROUND(..., 2) limits the result to two decimal places.

    LEFT JOIN keeps courses even if they do not yet have
    enrollment or grade records.
    --------------------------------------------------------------------------
    */

    const sql =
        "SELECT " +
        "c.CourseID, " +
        "c.CourseName, " +
        "c.Credits, " +
        "ROUND(AVG(e.Grade), 2) AS AverageGrade, " +
        "COUNT(e.EnrollmentID) AS EnrollmentTotal " +
        "FROM Courses c " +
        "LEFT JOIN Enrollments e " +
        "ON c.CourseID = e.CourseID " +
        "GROUP BY c.CourseID, c.CourseName, c.Credits " +
        "ORDER BY AverageGrade DESC, c.CourseName;";

    db.all(sql, [], (err, rows) => {

        if (err) {

            return res.status(500).json({
                success: false,
                message: "Unable to generate average grades by course.",
                error: err.message
            });

        }

        res.status(200).json({
            success: true,
            courseCount: rows.length,
            data: rows
        });

    });

};

/*
--------------------------------------------------------------------------
Export Controller Functions
--------------------------------------------------------------------------

Exports each report function so it can be used by
reportRoutes.js.
--------------------------------------------------------------------------
*/

module.exports = {
    getStudentSchedule, getCourseRoster, getCourseEnrollmentTotals,
    getSemesterEnrollmentTotals, getStudentsByMajor, getCoursesWithoutStudents,
    getAverageGradesByCourse
};