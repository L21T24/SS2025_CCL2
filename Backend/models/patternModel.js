const {} = require("../controllers/patternController");
const db = require('../services/database').config;
const{resolve} = require('node:dns');
const bcrypt = require("bcrypt");

let getPatterns = () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM pattern_projects', (err, results, fields) => {
        if (err) {
            console.log(err);
            reject(err);
        } else {
            resolve(results); // or resolve({ patterns: results })
        }
    });
});

let getPattern = (id) => new Promise((resolve, reject) => {
    db.query('SELECT * FROM pattern_projects WHERE project_id = ?', [id], (err, results) => {
        if (err) {
            reject(err);
        } else if (results.length === 0) {
            reject(new Error('Pattern Not Found'));
        } else {
            resolve(results[0]);
        }
    });
});


let newPattern = (patternData) => new Promise((resolve, reject) => {
    const db = require('../services/database').config;

    const sql = `INSERT INTO pattern_projects 
        (title, description, yarn_used, pattern_text, image, user_id)
        VALUES (?, ?, ?, ?, ?, ?)`;

    const values = [
        patternData.title,
        patternData.description,
        patternData.yarn_used,
        patternData.pattern_text,
        patternData.image,       // For now: null (until you add image upload)
        patternData.user_id
    ];

    console.log(values);
    console.log(sql)
    db.query(sql, values, (err, result) => {
        if (err) {
            console.error("Insert pattern error:", err);
            return reject(err);
        }
        resolve(result); // result.insertId will be returned
    });
});



let updatePattern = (patternData) => new Promise(async (resolve, reject) => {

    //userData.password = await bcrypt.hash(userData.password, 10);

    let sql = "UPDATE pattern_projects SET " +
        "title = " + db.escape(patternData.title) + ", " +
        "description = " + db.escape(patternData.description) + ", " +
        "yarn_used = " + db.escape(patternData.yarn_used) + ", " +
        "pattern_text = " + db.escape(patternData.pattern_text) + ", " +
        "image = " + db.escape(patternData.image) +
        " WHERE project_id = " + parseInt(patternData.pattern_id);


    db.query(sql, function (err, result) {
        if (err) {
            reject(err);
        } else {
            resolve(patternData);
        }
    })
});

let deletePattern = (patternId) => new Promise((resolve, reject) => {
    const sql = "DELETE FROM pattern_projects WHERE project_id = " + parseInt(patternId);

    db.query(sql, function (err, result) {
        if (err) {
            return reject(err);
        }
        resolve();
    });
});


let getPatternsFromUser = (id) => new Promise((resolve, reject) => {
    db.query('SELECT * FROM pattern_projects WHERE user_id = ?', [id], (err, results) => {
        if (err) {
            reject(err); // Real DB error
        } else {
            resolve(results); // Return empty array if no results
        }
    });
});



module.exports = {
    getPatterns,
    getPattern,
    newPattern,
    updatePattern,
    deletePattern,
    getPatternsFromUser
};
