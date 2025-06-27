const {resolve} = require('node:dns');

const db = require('../services/database').config;

const bcrypt = require('bcrypt');

let getUser = (id) => new Promise((resolve, reject) => {
        db.query('SELECT * FROM user WHERE user_id = ?', [id], (err, results) => {
        if (err) {
            reject(err);

        } else if (results.length === 0) {
            reject(new Error("Error 404: User not found"));
            // Return User
        } else {
            resolve(results[0]); // Return only one user
        }
    });
});


let updateUser = (id, userData) => new Promise(async (resolve, reject) => {
    const db = require('../services/database').config;

    try {
        // Only hash if password is given
        if (userData.password && userData.password !== '') {
            userData.password = await bcrypt.hash(userData.password, 10);
        }

        const sql = `UPDATE user SET 
            username = ?, 
            email = ?, 
            password = ?, 
            profile_picture = ?, 
            bio = ?, 
            favourite_yarn = ?, 
            crochet_level = ?
            WHERE user_id = ?`;

        const values = [
            userData.username,
            userData.email,
            userData.password,
            userData.profile_picture,
            userData.bio,
            userData.favourite_yarn,
            userData.crochet_level,
            id
        ];

        db.query(sql, values, (err, result) => {
            if (err) {
                console.error('Update user error:', err);
                return reject(err);
            }
            resolve(result);
        });

    } catch (err) {
        reject(err);
    }
});



let registerUser = (userData) => new Promise(async (resolve, reject) => {
    console.log(userData);
    userData.password = await bcrypt.hash(userData.password, 10);
    let sql = "INSERT INTO user (username, email, password, profile_picture, bio, favourite_yarn, crochet_level) VALUES (" +
        db.escape(userData.username) + ", " +
        db.escape(userData.email) + ", " +
        db.escape(userData.password) + ", " +
        db.escape(userData.profile_picture) + ", " +
        db.escape(userData.bio) + ", " +
        db.escape(userData.favourite_yarn) + ", " +
        db.escape(userData.crochet_level)
        + ")";

    console.log(sql); // helpful!

    db.query(sql, function (err, result) {
        if (err) {
            console.error('Error inserting user:', err); // log error for debugging
            reject(err);
        } else {

            resolve(userData); // or result.insertId etc.
        }
    });
});

let loginUser = ( {email, password} ) => new Promise((resolve, reject) => {

    db.query('SELECT * FROM user WHERE email = ?', [email], async (err, results) => {
        console.log(err)
        if (err) return reject(err);
        if (results.length === 0) return reject(new Error('Email not found'));

        const user = results[0];
        const match = await bcrypt.compare(password, user.password);

        if (!match) return reject(new Error('Incorrect password'));

        resolve(user);
    });
});



let deleteUser = (userId) => new Promise((resolve, reject) => {
    const sql = "DELETE FROM user WHERE user_id = " + parseInt(userId); // parseInt turn user id into number (integer)

    console.log(sql); // for debugging

    // Run the SQL command
    db.query(sql, function (err, result) {
        if (err) {
            reject(err); // something went wrong
        } else {
            // Resolve the Promise (no need to return data because the user is gone)
            resolve(); // success, no user data to return
        }
    });
});

module.exports = {
    getUser,
    updateUser,
    registerUser,
    deleteUser,
    loginUser
}