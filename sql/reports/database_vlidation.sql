---------------------------------------------
College Administration System
File: registrar_reports.sql

Purpose:
Contains SQL reports used by registrar staff.

Database:
SQLite
---------------------------------------------


---------------------------------------------
Report: Student Directory

Business Question:
"Who are the students currently in the system?"

SQL Concepts:
- SELECT
- ORDER BY
---------------------------------------------

SELECT

    -- Student identification information
    StudentID,
    FirstName,
    LastName,
    Email,
    Major

FROM Students

ORDER BY LastName;