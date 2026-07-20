/*--------------------------------------------
File:
studentController.js

Purpose:
Handles student-related business logic.

Responsibilities:
- Receive requests from routes
- Query database
- Return responses
---------------------------------------------
*/

const db = require("../database");



// ---------------------------------------------
// Get All Students
//
// Business Question:
// "Show me all students currently in the system."
//
// SQL Equivalent:
//
// SELECT * FROM Students;
//
// ---------------------------------------------

const getAllStudents = (req, res) => {


    const sql = `

        SELECT *

        FROM Students

        ORDER BY LastName;

    `;



    db.all(sql, [], (error, rows) => {


        if(error){

            console.error(error.message);

            res.status(500).json({

                error: "Database query failed"

            });

            return;
        }



        res.json(rows);


    });


};



// Export controller functions

module.exports = {

    getAllStudents

};