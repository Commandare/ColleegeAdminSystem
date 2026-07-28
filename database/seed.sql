-- ==========================================
-- College Administration System
-- Development Seed Data
-- ==========================================

PRAGMA foreign_keys = OFF;

DELETE FROM Enrollments;
DELETE FROM Students;
DELETE FROM Courses;
DELETE FROM Instructors;


-- ------------------------------------------
-- Students
---------------------------------------------

INSERT INTO Students
(StudentID, FirstName, LastName, Email, Major)

VALUES

(1,'John','Smith','john.smith@email.com','Computer Science'),
(2,'Jane','Doe','jane.doe@email.com','Business'),
(3,'Michael','Johnson','michael.johnson@email.com','Mathematics'),
(4,'Sarah','Brown','sarah.brown@email.com','Computer Science'),
(5,'David','Wilson','david.wilson@email.com','Cybersecurity'),
(6,'Emily','Davis','emily.davis@email.com','Computer Science'),
(7,'Robert','Miller','robert.miller@email.com','Business'),
(8,'Jessica','Garcia','jessica.garcia@email.com','Cybersecurity'),
(9,'Daniel','Martinez','daniel.martinez@email.com','Mathematics'),
(10,'Ashley','Anderson','ashley.anderson@email.com','Liberal Arts'),
(11,'Matthew','Taylor','matthew.taylor@email.com','Computer Science'),
(12,'Amanda','Thomas','amanda.thomas@email.com','Business'),
(13,'Christopher','Moore','chris.moore@email.com','Cybersecurity'),
(14,'Elizabeth','Jackson','elizabeth.jackson@email.com','Mathematics'),
(15,'Joshua','White','joshua.white@email.com','Computer Science');

-- ==========================================
-- Courses
-- ==========================================

INSERT INTO Courses
(CourseID, CourseName, Credits)

VALUES

(101,'Introduction to Programming',3),
(102,'Database Systems',4),
(103,'Web Development',3),
(104,'Computer Networks',3),
(105,'Cybersecurity Fundamentals',3),
(106,'Business Analytics',3),
(107,'Statistics',4),
(108,'College Mathematics',3),
(109,'Professional Communication',3),
(110,'Data Structures',4);

-- ==========================================
-- Instructors
-- ==========================================

INSERT INTO Instructors
(InstructorID, Name, Department)

VALUES

(1,'Dr. Adams','Computer Science'),
(2,'Dr. Williams','Mathematics'),
(3,'Dr. Clark','Business'),
(4,'Dr. Lewis','Cybersecurity'),
(5,'Dr. Hall','Liberal Arts');


-- ==========================================
-- Enrollments
-- ==========================================

INSERT INTO Enrollments
(EnrollmentID, StudentID, CourseID, Semester, Grade)

VALUES

(1,1,101,'Fall 2026',95),
(2,1,102,'Fall 2026',88),
(3,1,110,'Fall 2026',92),

(4,2,106,'Fall 2026',85),
(5,2,107,'Fall 2026',90),

(6,3,107,'Fall 2026',94),
(7,3,108,'Fall 2026',87),

(8,4,101,'Fall 2026',91),
(9,4,103,'Fall 2026',89),

(10,5,105,'Fall 2026',96),
(11,5,104,'Fall 2026',90),

(12,6,101,'Spring 2027',84),
(13,6,102,'Spring 2027',93),

(14,7,106,'Spring 2027',88),
(15,8,105,'Spring 2027',91),

(16,9,107,'Spring 2027',86),
(17,10,109,'Spring 2027',92),

(18,11,101,'Spring 2027',97),
(19,11,110,'Spring 2027',94),

(20,12,106,'Spring 2027',83),
(21,13,105,'Spring 2027',89),

(22,14,108,'Spring 2027',90),
(23,15,102,'Spring 2027',95);


