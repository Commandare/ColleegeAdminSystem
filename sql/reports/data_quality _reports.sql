----------------------------------------------- Duplicate Email Check
-- Purpose: Find duplicate student emails
-- ---------------------------------------------

SELECT
    Email,
    COUNT(*) AS DuplicateCount

FROM Students

GROUP BY Email

HAVING COUNT(*) > 1;

-- ---------------------------------------------
-- Missing Student Emails
-- ---------------------------------------------

SELECT
    StudentID,
    FirstName,
    LastName

FROM Students

WHERE Email IS NULL
OR Email = '';

-- ---------------------------------------------
-- Students Without Enrollment
-- ---------------------------------------------

SELECT
    Students.StudentID,
    Students.FirstName,
    Students.LastName

FROM Students

LEFT JOIN Enrollments

ON Students.StudentID = Enrollments.StudentID

WHERE Enrollments.EnrollmentID IS NULL;


-- ---------------------------------------------
-- Students With Heavy Course Loads
-- ---------------------------------------------

SELECT
    Students.FirstName,
    Students.LastName,
    COUNT(Enrollments.CourseID) AS CourseCount

FROM Students

INNER JOIN Enrollments

ON Students.StudentID = Enrollments.StudentID

GROUP BY Students.StudentID

HAVING CourseCount > 3;


-----------------------------------
-- Find students missing majors
-----------------------------------

SELECT *
FROM Students
WHERE Major IS NULL;

