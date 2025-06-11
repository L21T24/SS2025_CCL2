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




module.exports = router;
