/*
--------------------------------------------------------------------------
File: createDatabase.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Creates the SQLite database by executing schema.sql.
--------------------------------------------------------------------------
*/

const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const databasePath = path.join(__dirname, "college.db");
const schemaPath = path.join(__dirname, "schema.sql");

const db = new sqlite3.Database(databasePath);

const schema = fs.readFileSync(schemaPath, "utf8");

db.exec(schema, (err) => {

    if (err) {

        console.error("Unable to create database.");
        console.error(err.message);

    } else {

        console.log("Database created successfully.");

    }

    db.close();

});