const express = require('express');
const router = express.Router();
const patternController = require('../controllers/patternController');
const userController = require('../controllers/userController');
const authenticationService = require('../services/authentication');


router.get('/', (req, res) => {
    res.send('Pattern Controller loaded so easy ez ez max is the best.');
});

router.get('/patterns', patternController.getPatterns);

router.get('/user/:id', userController.getUser);


router.get('/add', (req, res) => {
    res.send('This route only accepts POST to register a user.');
});

router.post('/add', userController.registerUser)

router.post('/login', userController.loginUser); // assumes you made one


router.get('/patterns/:id', patternController.getPattern)






router.use(authenticationService.authenticateJWT);

router.post('/patterns/new' , patternController.newPattern)
router.put('/patterns/:id', patternController.updatePattern)
router.delete('/patterns/:id', patternController.deletePattern)
router.put('/user/:id', userController.updateUser)
router.delete('/user/:id', userController.deleteUser);




module.exports = router;