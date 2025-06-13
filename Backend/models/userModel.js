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


let updateUser = (userData) => new Promise(async (resolve, reject) => {
    // bcyrpt hashes the password
    // await waits till password is hashed
    // 10 are salt rounds
    // salt means the password gets added random data to "cover" the password and save that to the db. This makes sure the db password is hidden and that two poeple wont have the same hashed password
    if (!userData.password) {
        return reject(new Error("No password provided"));
    }
    userData.password = await bcrypt.hash(userData.password, 10);


    let sql = "UPDATE user SET " +
        "username =" + db.escape(userData.username) + //    escape means that the ode is gonna be safe and clean, eg. nobody could input sql into input flied to fuck with my database
        ", email =" + db.escape(userData.email) +
        ", password =" + db.escape(userData.password) +
        ", profile_picture =" + db.escape(userData.profile_picture) +
        ", bio =" + db.escape(userData.bio) +
        ", favourite_yarn =" + db.escape(userData.favourite_yarn) +
        ", crochet_level =" +db.escape(userData.crochet_level) +
        " WHERE user_id = " + parseInt(userData.user_id);

    console.log(sql);

    db.query(sql, function (err, result, fields) {
        if (err) {
            reject(err)
        }
        resolve(userData);
    })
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
        db.escape(userData.favoruite_yarn) + ", " +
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