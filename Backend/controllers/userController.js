const userModel = require('../models/userModel.js');

function getUser(req, res, next) {
    // Call userModel to get one user by ID from the URL (req.params.id)
    userModel.getUser(req.params.id) // user id
        // If successful, render the 'user' view and sends the user data to it
        .then(user => res.json({user}))
        .catch(err => {
            res.status(500);
            next(err); // hands it to middle ware?
        });
}

function updateUser(req, res, next) {
    // Call userModel to update the user with the data from the form (req.body)
    userModel.updateUser(req.body)
        // If successful, render the 'user' view and show the updated user data
        .then(user => res.json({user}))
        // If there is an error, send HTTP status 500 (server error)
        .catch(err => res.sendStatus(500));
}

function registerUser(req, res) {
    userModel.registerUser(req.body)
        .then(user => res.json({user}))
        .catch(err => res.sendStatus(500));
}

function deleteUser(req, res) {
    userModel.deleteUser(req.params.id)
    .then(user => res.redirect('/'))
    .catch(err => res.sendStatus(500));
}

module.exports = {
    getUser,
    updateUser,
    registerUser,
    deleteUser,
}