const userModel = require('../models/userModel.js');

function getUser(req, res, next) {
    // Call userModel to get one user by ID from the URL (req.params.id)
    userModel.getUser(req.params.id) // user id
        // If successful, render the 'user' view and sends the user data to it
        .then(user => res.render('user', {user}))
        .catch(err => {
            res.status(500);
            next(err); // hands it to middle ware?
        });
}

module.exports = {
    getUser,
}