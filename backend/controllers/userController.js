const userModel = require('../models/userModel.js');

const jwt = require('jsonwebtoken');


const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

function getUser(req, res, next) {

    // Call userModel to get one user by ID from the URL (req.params.id)
    userModel.getUser(req.params.id) // user id
        // If successful, render the 'user' view and sends the user data to it
        .then(user => res.json(user))
        .catch(err => {
            res.status(500);
            next(err); // hands it to middle ware?
        });
}

const updateUser = async (req, res) => {
    const userId = req.params.id;

    const userData = {
        username: req.body.username,
        email: req.body.email,
        password: req.body.password,
        profile_picture: req.file ? req.file.buffer : null, // multer reads buffer
        bio: req.body.bio,
        favourite_yarn: req.body.favourite_yarn,
        crochet_level: req.body.crochet_level
    };

    try {
        const result = await userModel.updateUser(userId, userData);
        res.status(200).json({ message: "User updated", result });
    } catch (err) {
        console.error("Error updating user:", err);
        res.status(500).json({ message: "Failed to update user", error: err.message });
    }
};


function registerUser(req, res) {
    userModel.registerUser(req.body)
        .then(user => res.json({user}))
        .catch(err => res.sendStatus(500));
}

function deleteUser(req, res) {
    userModel.deleteUser(req.params.id)
        .then(() => res.status(200).json({ message: 'User deleted successfully' }))
        .catch(err => {
            console.error(err);
            res.status(500).json({ message: 'Failed to delete user' });
        });
}



function loginUser(req, res) {
    console.log(req.body);
    userModel.loginUser(req.body)
        .then(user => {
            const token = jwt.sign({
                id: user.user_id,
                name: user.username,
                role: user.role || 'user'
            }, ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

            res.cookie('accessToken', token, {
                httpOnly: true,
            });
            res.json({ message: 'Login successful', userId: user.user_id, token: token });
        })
        .catch(err => {
            console.error('Login error:', err.message);
            res.status(401).json({ error: err.message });
        });
}

module.exports = {
    getUser,
    updateUser,
    registerUser,
    deleteUser,
    loginUser
}