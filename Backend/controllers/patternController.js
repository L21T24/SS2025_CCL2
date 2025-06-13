const patternModel = require("../models/patternModel.js");
//const {deletePattern} = require("../models/patternModel");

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

function updatePattern(req, res, next) {
    const patternData = req.body.pattern; // matches your Postman body
    patternData.pattern_id = req.params.id; // sync with route param

    patternModel.updatePattern(patternData)
        .then(updated => res.status(200).json({ pattern: updated }))
        .catch(err => {
            console.error("Update failed:", err);
            res.status(500).json({ error: err.message });
        });
}



function deletePattern (req, res, next) {
    patternModel.deletePattern(req.params.id)
        .then(pattern => res.redirect('/'))
        .catch(err => res.sendStatus(500))
}

module.exports = {
    getPatterns,
    getPattern,
    newPattern,
    updatePattern,
    deletePattern,

}
