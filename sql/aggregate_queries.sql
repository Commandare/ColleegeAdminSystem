SELECT COUNT(*) FROM Students;

SELECT AVG(Grade)
FROM Enrollments;

SELECT MAX(Grade)
FROM Enrollments;

SELECT MIN(Grade)
FROM Enrollments;

SELECT
    Courses.CourseName,
    COUNT(*) AS StudentCount
FROM Enrollments
INNER JOIN Courses
ON Courses.CourseID = Enrollments.CourseID
GROUP BY Courses.CourseName;