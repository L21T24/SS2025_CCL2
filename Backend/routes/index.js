const express = require('express');
const router = express.Router();
//const patternController = require('../controllers/patternController');

// Example endpoint: GET /patterns
router.get('/', (req, res) => {
    res.send('Pattern Controller loaded so easy ez ez max is the best.');
});



module.exports = router;
