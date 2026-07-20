-- ==========================================
-- Registrar Reports
-- College Administration System
-- ==========================================

-- ==========================================
-- Report: Student Directory
-- Purpose: Display all students alphabetically
-- ==========================================

SELECT
    StudentID,
    FirstName,
    LastName,
    Email,
    Major
FROM Students
ORDER BY LastName ASC;

-- ==========================================
-- Report: Students by Major
-- Purpose: Count students grouped by major
-- ==========================================

SELECT
    Major,
    COUNT(*) AS TotalStudents
FROM Students
GROUP BY Major
ORDER BY TotalStudents DESC;

-- ==========================================
-- Report: Student Enrollment Report
-- Purpose: Show students with courses
-- ==========================================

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
    ON Courses.CourseID = Enrollments.CourseID

ORDER BY Students.LastName;


-- ==========================================
-- Report: Course Enrollment Count
-- Purpose: Count students per course
-- ==========================================

SELECT
    Courses.CourseName,
    COUNT(Enrollments.StudentID) AS NumberOfStudents

FROM Courses

LEFT JOIN Enrollments
    ON Courses.CourseID = Enrollments.CourseID

GROUP BY Courses.CourseName

ORDER BY NumberOfStudents DESC;

-- ==========================================
-- Report: Average Grade by Course
-- Purpose: Calculate course performance
-- ==========================================

SELECT
    Courses.CourseName,
    AVG(Enrollments.Grade) AS AverageGrade

FROM Courses

INNER JOIN Enrollments
    ON Courses.CourseID = Enrollments.CourseID

GROUP BY Courses.CourseName

ORDER BY AverageGrade DESC;
-----------------------------------
-- Student Course Schedule
-----------------------------------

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