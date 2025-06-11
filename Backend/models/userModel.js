const {resolve} = require('node:dns');

//import the stuff from the database.js
const db = require('../services/database').config;
// password stuff -> look into that!!
const bcrypt = require('bcrypt');

let getUser = (id) => new Promise((resolve, reject) => {
    // Run a SQL query to select the user with the given ID
    // '?' is a placeholder to prevent SQL injection (safe way to pass values)
    db.query('SELECT * FROM users WHERE id = ?', [id], (err, results) => {

        // If there is an SQL/database error, reject the Promise with the error
        if (err) {
            reject(err);
            // query successful but no User found to this ID
            // If the query runs fine but no user is found (empty results), reject with a custom error
        } else if (results.length === 0) {
            reject(new Error("Error 404: User not found"));
            // Return User
        } else {
            resolve(results[0]); // Return only one user
        }
    });
});

module.exports = {
    getUser,
}