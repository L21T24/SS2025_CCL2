const jwt = require('jsonwebtoken'); // for creating and verifying tokens
const ACCESS_TOKEN_SECRET = process.env.ACCESS_TOKEN_SECRET; // secret key for signing tokens
const bcrypt = require('bcrypt'); // for securely comparing passwords