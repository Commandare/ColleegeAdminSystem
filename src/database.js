/*
---------------------------------------------
File:
database.js

Purpose:
Creates the connection between Node.js
and the SQLite database.

Responsibilities:
- Locate the correct database file
- Open database connection
- Export database object
---------------------------------------------
*/


const sqlite3 = require("sqlite3").verbose();

const path = require("path");



// ---------------------------------------------
// Database Location
//
// __dirname = the folder where this file lives.
//
// database.js is inside src.
//
// Move up one level to CollegeAdminSystem,
// then enter the database folder.
//
// Final path:
// CollegeAdminSystem/database/college.db
// ---------------------------------------------

const dbPath = path.join(__dirname, "..", "database", "college.db");


console.log("Using database:");
console.log(dbPath);



// ---------------------------------------------
// Database Connection
// ---------------------------------------------

const db = new sqlite3.Database(dbPath, (error) => {


    if(error){

        console.error("Database connection failed:");

        console.error(error.message);

        return;

    }


    console.log("Connected to SQLite database.");

    db.run("PRAGMA foreign_keys = ON;");

});



// ---------------------------------------------
// Export Database Connection
// ---------------------------------------------

module.exports = db;