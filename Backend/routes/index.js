const express = require('express');
const router = express.Router();
const patternController = require('../controllers/patternController');
const patternModel = require('../models/patternModel');
const userController = require('../controllers/userController');
const userModel = require('../models/userModel');


router.get('/', (req, res) => {
    res.send('Pattern Controller loaded so easy ez ez max is the best.');
});

router.get('/patterns', patternController.getPatterns);

router.get('/user/:id', userController.getUser);
router.post('/user/:id', userController.updateUser)
//router.post('/:id/delete', userController.deleteUser);
router.delete('/user/:id', userController.deleteUser);


router.get('/add', (req, res) => {
    res.send('This route only accepts POST to register a user.');
});

router.post('/add', userController.registerUser)

router.get('/patterns/:id', patternController.getPattern)

router.post('/patterns/new' , patternController.newPattern)
module.exports = router;
