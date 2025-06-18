const express = require('express');
const router = express.Router();
const multer = require('multer');
const upload = multer({
    destination: 'uploads/' }); // saves files to /uploads folder

const patternController = require('../controllers/patternController');
const userController = require('../controllers/userController');
const authenticationService = require('../services/authentication');


router.get('/', (req, res) => {
    res.send('Homepage?');
});

router.get('/patterns', patternController.getPatterns);



router.post('/register', upload.single('images'), userController.registerUser);



router.get('/user/new', (req, res) => {
    res.send('This route only accepts POST to register a user.');
});

router.post('/users', upload.single('profile_picture'), userController.registerUser);



router.post('/login', userController.loginUser); // assumes you made one


router.get('/patterns/:id', patternController.getPattern)

router.get('/user/:id', userController.getUser);

router.get('/user/patterns/:id', patternController.getPatternsFromUser);



router.use(authenticationService.authenticateJWT);

router.get('/logout', (req, res) => {
    res.clearCookie('accessToken'); // name of your token cookie
    res.send({ message: 'Logged out' });
});



router.post('/patterns/new' , patternController.newPattern)
router.put('/patterns/:id', patternController.updatePattern)
router.delete('/patterns/:id', patternController.deletePattern)
router.put('/user/:id', upload.single('profile_picture'), userController.updateUser)
router.delete('/user/:id', userController.deleteUser);






module.exports = router;