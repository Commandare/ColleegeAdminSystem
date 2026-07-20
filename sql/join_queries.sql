SELECT
    Students.FirstName,
    Students.LastName,
    Courses.CourseName,
    Enrollments.Grade
FROM Students
INNER JOIN Enrollments
    ON Students.StudentID = EnrollmentID
INNER JOIN
    ON Courses.CourseID = Enrollments.CourseID;