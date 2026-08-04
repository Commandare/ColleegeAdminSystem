/*
--------------------------------------------------------------------------
File: app.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Creates, configures, and starts the Express web server.

Responsibilities:
- Load required application modules.
- Configure Express middleware.
- Register API routes.
- Handle incoming HTTP requests.
- Return JSON responses.
- Handle application errors.
- Start the web server.

This file serves as the application's main entry point.

--------------------------------------------------------------------------
*/


/*
--------------------------------------------------------------------------
Import Dependencies
--------------------------------------------------------------------------

Express:
Creates the web server and handles HTTP requests.

Route Files:
Each route file manages one area of the application.

--------------------------------------------------------------------------
*/

const express = require("express");

const studentRoutes = require("./routes/studentRoutes");
const courseRoutes = require("./routes/courseRoutes");
const enrollmentRoutes = require("./routes/enrollmentRoutes");
const instructorRoutes = require("./routes/instructorRoutes");
const reportRoutes = require("./routes/reportRoutes");

/*
--------------------------------------------------------------------------
Create Express Application
--------------------------------------------------------------------------

Creates the Express application object.

Every incoming request first passes through this object
before being routed to the appropriate controller.

--------------------------------------------------------------------------
*/

const app = express();


/*
--------------------------------------------------------------------------
Configure Middleware
--------------------------------------------------------------------------

Purpose:
Enable support for JSON request bodies.

Example Request:

POST /students

{
    "FirstName": "John",
    "LastName": "Smith",
    "Email": "john@email.com",
    "Major": "Computer Science"
}

--------------------------------------------------------------------------
*/

app.use(express.json());


/*
--------------------------------------------------------------------------
Root Route
--------------------------------------------------------------------------

Purpose:
Verify that the API is running.

HTTP Method:
GET

Endpoint:
/

Returns:
Basic API information.

--------------------------------------------------------------------------
*/

app.get("/", (req, res) => {

    res.status(200).json({

        success: true,

        application: "College Administration System",

        version: "1.0.0",

        message: "API is running successfully."

    });

});


/*
--------------------------------------------------------------------------
Student Routes
--------------------------------------------------------------------------

Base URL:
/students

Examples:

GET    /students

GET    /students/1

POST   /students

PUT    /students/1

DELETE /students/1

--------------------------------------------------------------------------
*/

app.use("/students", studentRoutes);


/*
--------------------------------------------------------------------------
Course Routes
--------------------------------------------------------------------------

Base URL:
/courses

Examples:

GET    /courses

GET    /courses/101

POST   /courses

PUT    /courses/101

DELETE /courses/101

--------------------------------------------------------------------------
*/

app.use("/courses", courseRoutes);


/*
--------------------------------------------------------------------------
Enrollment Routes
--------------------------------------------------------------------------

Base URL:
/enrollments

Examples:

GET    /enrollments

GET    /enrollments/5

POST   /enrollments

PUT    /enrollments/5

DELETE /enrollments/5

--------------------------------------------------------------------------
*/

app.use("/enrollments", enrollmentRoutes);


/*
--------------------------------------------------------------------------
Instructor Routes
--------------------------------------------------------------------------

Base URL:
/instructors

Examples:

GET    /instructors

GET    /instructors/1

POST   /instructors

PUT    /instructors/1

DELETE /instructors/1

--------------------------------------------------------------------------
*/

app.use("/instructors", instructorRoutes);
app.use("/students", studentRoutes);
app.use("/courses", courseRoutes);
app.use("/enrollments", enrollmentRoutes);
app.use("/instructors", instructorRoutes);
app.use("/reports", reportRoutes);

/*
The 404 handler remains below every valid route.
*/
app.use((req, res) => {
    res.status(404).json({
        success: false,
        message: "Route not found."
    });
});

/*
--------------------------------------------------------------------------
404 Route Handler
--------------------------------------------------------------------------

Purpose:
Handles requests for routes that do not exist.

Example:

GET /unknownRoute

Returns:

HTTP 404

--------------------------------------------------------------------------
*/

app.use((req, res) => {

    res.status(404).json({

        success: false,

        message: "Route not found."

    });

});


/*
--------------------------------------------------------------------------
Global Error Handler
--------------------------------------------------------------------------

Purpose:
Catch unexpected application errors that were not
handled elsewhere.

Returns:

HTTP 500

--------------------------------------------------------------------------
*/

app.use((err, req, res, next) => {

    console.error(err.stack);

    res.status(500).json({

        success: false,

        message: "Internal server error."

    });

});


/*
--------------------------------------------------------------------------
Server Configuration
--------------------------------------------------------------------------

Purpose:
Specify the port used by the web server.

Uses the PORT environment variable when deployed.

Defaults to port 3000 during development.

--------------------------------------------------------------------------
*/

const PORT = process.env.PORT || 3000;


/*
--------------------------------------------------------------------------
Start Server
--------------------------------------------------------------------------

Begins listening for incoming HTTP requests.

--------------------------------------------------------------------------
*/

app.listen(PORT, () => {

    console.log("--------------------------------------------------");
    console.log("College Administration System");
    console.log("Environment : Develeopment");
    console.log("Server port  : 3000 ");
    console.log("API Stataus : Running ");
    console.log("--------------------------------------------------");

});


/*
--------------------------------------------------------------------------
Application Architecture
--------------------------------------------------------------------------

                Browser / Postman
                        │
                        ▼
                    app.js
                        │
                        ▼
                  Express Router
                        │
        ┌───────────────┼────────────────┐
        │               │                │
        ▼               ▼                ▼

 Student Routes   Course Routes   Enrollment Routes
        │               │                │
        ▼               ▼                ▼

 Student Controller   Course Controller   Enrollment Controller
        │               │                │
        └───────────────┼────────────────┘
                        │
                        ▼
                  SQLite Database

                        ▲
                        │

             Instructor Routes
                        │
                        ▼

            Instructor Controller

--------------------------------------------------------------------------
Application Startup Sequence
--------------------------------------------------------------------------

1. Load application dependencies.

2. Create the Express application.

3. Configure middleware.

4. Register API routes.

5. Enable error handling.

6. Start the web server.

7. Wait for incoming HTTP requests.

--------------------------------------------------------------------------
*/