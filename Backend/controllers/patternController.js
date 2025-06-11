const patternModel = require("../models/patternModel.js");

function getPatterns (req, res, next){
    patternModel.getPatterns()
        .then(patterns => res.json({patterns}))
        .catch(err => res.json(err))

}

function getPattern (req, res, next){
    patternModel.getPattern(req.params.id)
        .then(pattern => res.json({pattern}))
        .catch(err => res.json(err))
}

function newPattern(req, res, next) {
    patternModel.newPattern(req.body)
        .then(result => res.status(201).json({
            message: 'Pattern created',
            patternId: result.insertId
        }))
        .catch(err => {
            console.error("Pattern creation failed:", err);
            res.status(500).json({ error: err.message });
        });
}

function updatePattern (req, res, next) {
    patternModel.updatePattern(req.body)
        .then(pattern => res.json({pattern}))
        .catch(err => res.json(err))
}


module.exports = {
    getPatterns,
    getPattern,
    newPattern,

}
