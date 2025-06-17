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

const patternModel = require('../models/patternModel');

const newPattern = async (req, res) => {
    try {
        console.log("req.body:", req.body);  // Check if data comes through
        console.log("req.file:", req.file);  // If you add image handling later

        const patternData = {
            title: req.body.title,
            description: req.body.description,
            yarn_used: req.body.yarn_used,
            pattern_text: req.body.pattern_text,
            image: null, // or req.file.filename later
            user_id: req.body.user_id, // Will be undefined if you're not sending it
        };

        const result = await patternModel.newPattern(patternData);
        res.status(201).json({ message: "Pattern created", id: result.insertId });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Error creating pattern", error: error.message });
    }
};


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






module.exports = {
    getPatterns,
    getPattern,
    newPattern,
    updatePattern,
    deletePattern,
};
