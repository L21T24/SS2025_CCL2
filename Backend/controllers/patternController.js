const patternModel = require("../models/patternModel.js");

function getPatterns (req, res, next){
    patternModel.getPatterns()
        .then(patterns => res.json({patterns}))
        .catch(err => res.json(err))

}

module.exports = {
    getPatterns,
}
