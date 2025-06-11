const db = require('../services/database').config;

let getPatterns = () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM pattern_projects', (err, results, fields) => {
        if (err) {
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
    const sql = "INSERT INTO pattern_projects (title, description, yarn_used, pattern_text, image, user_id) VALUES (" +
        db.escape(patternData.title) + ", " +
        db.escape(patternData.description) + ", " +
        db.escape(patternData.yarn_used) + ", " +
        db.escape(patternData.pattern_text) + ", " +
        db.escape(patternData.image) + ", " +
        db.escape(patternData.user_id) +
        ")";

    console.log("Executing SQL:", sql);

    db.query(sql, function (err, result) {
        if (err) {
            console.error("Insert pattern error:", err);
            return reject(err);
        }
        resolve(result);
    });
});





module.exports = {
    getPatterns,
    getPattern,
    newPattern,
};
