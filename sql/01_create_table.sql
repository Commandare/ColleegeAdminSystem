</> SQL
--Creates the sudents Table
CREATE TABLE Students(
    StudentID INTEGER PRIMARY KEY,
    FirstName TEXT NOT NULL,
    LastName TEXT NOT NULL,
    Email TEXT UNIQUE,
    Major TEXT
);
--Creates the courses Table
CREATE TABLE Courses(
    CourseID INTEGER PRIMARY KEY,
    CourseName TEXT NOT NULL,
    Credits INTEGER
);

--Creates the Instreuctors Table
CREATE TABLE Instructors(
    InstructorID INTEGER PRIMARY KEY,
    Name TEXT NOT NULL,
    Department TEXT
    
);

--Creates the Enrollments Table
CREATE TABLE Enrollments(
    EnrollmentID INTEGER PRIMARY KEY,
    StudentID INTEGER,
    CourseID INTEGER,
    Semester TEXT,
    Grade REAL,
    FOREIGN KEY(StudentID) REFERENCES Students(StudentID),
    FOREIGN KEY(CourseID) REFERENCES Courses(CourseID)
);
