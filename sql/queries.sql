
/*Display All students

SELECT *
FROM Students;
*/

/*
--Show only names and Major
SELECT
	FirstName,
	LastName,
	Major
FROM Students;
*/

/*
--Sort by LastName
SELECT *
FROM Students
ORDER BY LastName;
*/

/*
--Sort by FirstName
SELECT *
FROM Students
ORDER BY FirstName;
*/

/*
--Sort by Major
SELECT *
FROM Students
ORDER BY Major;
*/

/*
-- SELECT Computer Science
SELECT *
FROM Students
WHERE Major = 'Computer Science';
*/

/*
-- Count Students
SELECT COUNT(*) AS StudentCount
FROM Students;
*/
/*
--Return average Grade.
SELECT AVG(Grade) AS AverageGrade
FROM Enrollments;
*/

/*
--Return Highest and Grade
SELECT MAX(Grade) AS HighestGrade
FROM Enrollments;
*/

/*
--Return Lowest Grades
SELECT MIN(Grade) AS LowestGrade
FROM Enrollments;
*/

/*
-- INNER JOIN
SELECT
    Students.FirstName,
    Students.LastName,
    Courses.CourseName,
    Enrollments.Semester,
    Enrollments.Grade
FROM Students
INNER JOIN Enrollments
    ON Students.StudentID = Enrollments.StudentID
INNER JOIN Courses
    ON Courses.CourseID = Enrollments.CourseID;
*/

/*
-- GROUP by
SELECT
    Courses.CourseName,
    COUNT(*) AS TotalStudents
FROM Enrollments
INNER JOIN Courses
    ON Courses.CourseID = Enrollments.CourseID
GROUP BY Courses.CourseName;
*/

/*
-- Average Grade by Course
SELECT
    Courses.CourseName,
    AVG(Enrollments.Grade) AS AverageGrade
FROM Enrollments
INNER JOIN Courses
    ON Courses.CourseID = Enrollments.CourseID
GROUP BY Courses.CourseName;
*/

/*
--Students With No Enrollments
SELECT
    Students.FirstName,
    Students.LastName
FROM Students
LEFT JOIN Enrollments
    ON Students.StudentID = Enrollments.StudentID
WHERE Enrollments.StudentID IS NULL;
*/

/*
--Update a Students
UPDATE Students
SET Major = 'Information Technology'
WHERE StudentID = 5;
*/

/*
--Verify UPDATE
SELECT *
FROM Students
WHERE StudentID = 5;
*/
/*
--Verify UPDATE
SELECT *
FROM Students
*/
/*
--DELETE Students
DELETE FROM Students
WHERE StudentID = 5;
8/