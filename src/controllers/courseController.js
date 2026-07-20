/*
---------------------------------------------
File:
courseController.js

Purpose:
Handles course-related database operations.

Responsibilities:
- Retrieve course data
- Send course responses
---------------------------------------------
*/


const db = require("../database");



// ---------------------------------------------
// Get All Courses
//
// Business Question:
// "What courses are currently available?"
//
// SQL Equivalent:
//
// SELECT * FROM Courses;
//
// ---------------------------------------------

const getAllCourses = (req, res) => {
    console.log("GET COURSES CALLED");


    const sql = `

        SELECT *
        FROM Courses
        ORDER BY CourseName;

    `;


    db.all(sql, [], (error, rows) => {


        if(error){

            console.error(error.message);


            res.status(500).json({

                error: "Unable to retrieve courses"

            });


            return;

        }



        res.json(rows);


    });


};



// ---------------------------------------------
// Export Functions
//
// Allows routes to use these methods.
// ---------------------------------------------

module.exports = {

    getAllCourses

};