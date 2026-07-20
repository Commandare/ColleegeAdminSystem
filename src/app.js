/*
---------------------------------------------
File:
app.js

Purpose:
Creates and starts the Express web server.

Responsibilities:
- Load Express
- Configure middleware
- Register routes
- Start application server
---------------------------------------------
*/


// ---------------------------------------------
// Import Dependencies
//
// Express creates the web server.
// Student routes contain student-related URLs.
// ---------------------------------------------

const express = require("express");

const studentRoutes = require("./routes/studentRoutes");

const courseRoutes = require("./routes/courseRoutes");

// ---------------------------------------------
// Create Express Application
//
// This creates the server object that will
// receive and respond to requests.
// ---------------------------------------------

const app = express();



// ---------------------------------------------
// Middleware
//
// Allows the application to read JSON data
// sent from clients.
//
// Example:
// A frontend application sending student data.
// ---------------------------------------------

app.use(express.json());



// ---------------------------------------------
// Test Route
//
// Purpose:
// Confirms that the API is running.
//
// URL:
// GET http://localhost:3000
// ---------------------------------------------

app.get("/", (req, res) => {

    res.send("College Administration System API Running");

});


// ---------------------------------------------
// Student Routes
//
// All URLs beginning with /students
// will use studentRoutes.
//
// Example:
// GET /students
// ---------------------------------------------

app.use("/students", studentRoutes);



// ---------------------------------------------
// Course Routes
//
// All URLs beginning with /courses
// will use courseRoutes.
//
// Example:
// GET /courses
// ---------------------------------------------

app.use("/courses", courseRoutes);



// ---------------------------------------------
// Server Configuration
//
// Port 3000 is where the application listens
// for incoming requests.
// ---------------------------------------------
const PORT = 3000;



// ---------------------------------------------
// Start Server
//
// Begins listening for incoming requests.
// ---------------------------------------------

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);

});


/*
---------------------------------------------
app.js Execution Order

1. "Bring in tools"
       ||
       \/
require()

2. "Build the server"
       ||
       \/
const app = express()

3. "Teach the server what to do"
       ||
       \/
app.use()
app.get()

4. "Turn the server on"
       ||
       \/
app.listen()

---------------------------------------------
*/


/*
---------------------------------------------
app.js

Import:
    express
    studentRoutes
    courseRoutes

        ↓

Create Express app

        ↓

Enable JSON middleware

        ↓

Register routes:

    /students
        |
        ↓
    studentRoutes.js


    /courses
        |
        ↓
    courseRoutes.js

        ↓

Start server

---------------------------------------------
*/