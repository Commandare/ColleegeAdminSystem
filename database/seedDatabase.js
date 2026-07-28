/*
--------------------------------------------------------------------------
File: seedDatabase.js
--------------------------------------------------------------------------

Project:
College Administration System

Purpose:
Loads development data into the database.
--------------------------------------------------------------------------
*/

const sqlite3 = require("sqlite3").verbose();
const fs = require("fs");
const path = require("path");

const databasePath = path.join(__dirname, "college.db");
const seedPath = path.join(__dirname, "seed.sql");

const db = new sqlite3.Database(databasePath);

const seed = fs.readFileSync(seedPath, "utf8");

db.exec(seed, (err) => {

    if (err) {

        console.error("Unable to seed database.");
        console.error(err.message);

    } else {

        console.log("Database seeded successfully.");

    }

    db.close();

});