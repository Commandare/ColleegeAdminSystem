/*
--------------------------------------------------------------------------
File: schema.sql
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Creates every table required by the application.

Tables:
- Students
- Courses
- Instructors
- Enrollments

This file should only create the database structure.
It does NOT insert any data.

Execution Order:
1. Students
2. Courses
3. Instructors
4. Enrollments
--------------------------------------------------------------------------
*/

PRAGMA foreign_keys = ON;

/*
--------------------------------------------------------------------------
Drop Existing Tables

Drops existing tables before recreating them.

The order matters because Enrollments references
Students and Courses.
--------------------------------------------------------------------------
*/

DROP TABLE IF EXISTS Enrollments;
DROP TABLE IF EXISTS Students;
DROP TABLE IF EXISTS Courses;
DROP TABLE IF EXISTS Instructors;

/*
--------------------------------------------------------------------------
Students
--------------------------------------------------------------------------
*/

CREATE TABLE Students (

    StudentID INTEGER PRIMARY KEY,

    FirstName TEXT NOT NULL,

    LastName TEXT NOT NULL,

    Email TEXT NOT NULL UNIQUE,

    Major TEXT NOT NULL

);

/*
--------------------------------------------------------------------------
Courses
--------------------------------------------------------------------------
*/

CREATE TABLE Courses (

    CourseID INTEGER PRIMARY KEY,

    CourseName TEXT NOT NULL,

    Credits INTEGER NOT NULL

);

/*
--------------------------------------------------------------------------
Instructors
--------------------------------------------------------------------------
*/

CREATE TABLE Instructors (

    InstructorID INTEGER PRIMARY KEY,

    Name TEXT NOT NULL,

    Department TEXT NOT NULL

);

/*
--------------------------------------------------------------------------
Enrollments
--------------------------------------------------------------------------
*/

CREATE TABLE Enrollments (

    EnrollmentID INTEGER PRIMARY KEY,

    StudentID INTEGER NOT NULL,
    
    CourseID INTEGER NOT NULL,

    Semester TEXT NOT NULL,

    Grade INTEGER,

    FOREIGN KEY (StudentID)
        REFERENCES Students(StudentID)
        ON DELETE CASCADE,

    FOREIGN KEY (CourseID)
        REFERENCES Courses(CourseID)
        ON DELETE CASCADE
    UNIQUE (StudentID, CourseID, Semester)

);