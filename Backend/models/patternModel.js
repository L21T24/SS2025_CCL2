const db = require('../services/database').config;

let getPatterns = () => new Promise((resolve, reject) => {
    db.query('SELECT * FROM pattern', (err, results, fields) => {
        if (err) {
            reject(err);
        } else {
            resolve(results); // or resolve({ patterns: results })
        }
    });
});

module.exports = {
    getPatterns
};
