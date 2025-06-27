const patternModel = require("../models/patternModel.js");
const userModel = require("../models/userModel");
//const {deletePattern} = require("../models/patternModel");

function getPatterns (req, res, next){
    patternModel.getPatterns()
        .then(patterns => res.json(patterns))
        .catch(err => res.json(err))

}

function getPattern (req, res, next){
    patternModel.getPattern(req.params.id)
        .then(pattern => res.json(pattern))
        .catch(err => res.json(err))
}

function newPattern(req, res, next) {
    console.log('Uploaded file:', req.file); // 👀 Add this
    const patternData = req.body;

    // Add uploaded image filename from multer (if any)
    if (req.file) {
        patternData.image = req.file.filename;
    } else {
        patternData.image = null; // Or a default value
    }

    patternModel.newPattern(patternData)
        .then(result => res.status(201).json({
            message: 'Pattern created',
            project_id: result.insertId
        }))
        .catch(err => {
            console.error("Pattern creation failed:", err);
            res.status(500).json({ error: err.message });
        });
}


function updatePattern(req, res, next) {
    const patternData = req.body;
    patternData.pattern_id = req.params.id;

    // Optional: If a new image was uploaded
    if (req.file) {
        patternData.image = req.file.filename;
    }

    patternModel.updatePattern(patternData)
        .then(updated => res.status(200).json({ pattern: updated }))
        .catch(err => {
            console.error("Update failed:", err);
            res.status(500).json({ error: err.message });
        });
}

function deletePattern (req, res, next) {
    patternModel.deletePattern(req.params.id)
        .then(() => res.status(200).json({ message: 'Pattern deleted successfully' }))
        .catch(err => {
            console.error("Delete failed:", err);
            res.status(500).json({ message: 'Failed to delete pattern' });
        });
}

function getPatternsFromUser(req, res, next) {

    // Call userModel to get one user by ID from the URL (req.params.id)
    patternModel.getPatternsFromUser(req.params.id) // user id
        // If successful, render the 'user' view and sends the user data to it
        .then(user => res.json(user))
        .catch(err => {
            res.status(500);
            next(err); // hands it to middle ware?
        });
}

module.exports = {
    getPatterns,
    getPattern,
    newPattern,
    updatePattern,
    deletePattern,
    getPatternsFromUser,

}
