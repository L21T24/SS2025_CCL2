
require('dotenv').config();
const mysql = require('mysql2');

console.log('Username:', process.env.DB_USERNAME);
console.log('Password:', process.env.DB_PASSWORD ? 'loaded' : 'MISSING');


// this is needed for the database

const config = mysql.createConnection({
    host: 'atp.fhstp.ac.at',
    user: process.env.DB_USERNAME,
    password: process.env.DB_PASSWORD,
    port: 8007,
    database: 'cc241025',
})

config.connect(function(err) {
    if (err) throw err;
    console.log('Connected to Database');
})

module.exports = {config};