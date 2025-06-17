const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');
const db = require('./database').config; // adjust path if needed

const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET;

async function authenticateUser({ email, password }, res) {
    db.query('SELECT * FROM user WHERE email = ?', [email], async (err, results) => {
        if (err) {
            console.error("DB error:", err);
            return res.status(500).send("Database error");
        }

        if (results.length === 0) {
            return res.status(401).send("Email or password not correct");
        }

        const user = results[0];

        const valid = await bcrypt.compare(password, user.password);
        if (!valid) {
            return res.status(401).send("Email or Password not correct");
        }

        const accessToken = jwt.sign({
            id: user.userId,
            name: user.username,
            role: user.role || "user"
        }, ACCESS_TOKEN_SECRET, { expiresIn: '1h' });

        res.cookie('accessToken', accessToken, { httpOnly: true });
        res.redirect('/users/' + user.userId); // or use res.json if API-only
    });
}

function authenticateJWT(req, res, next) {
    console.log(req.cookies);
    const token = req.cookies['accessToken'];
    if (!token) {
        console.error("Token not set");
        return res.status(401).send('Unauthorized');

    }

    jwt.verify(token, ACCESS_TOKEN_SECRET, (err, user) => {
        if (err) {
            console.error("JWT verify error:", err);
            res.status(403);
            return next(err);
        }

        req.user = user;
        next();
    });
}

module.exports = {
    authenticateUser,
    authenticateJWT
};
