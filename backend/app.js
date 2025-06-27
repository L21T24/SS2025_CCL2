// Import the Express framework
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const port = process.env.PORT || 3000;
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./services/database.js')

// Load environment variables from .env file
require("dotenv").config();

// Enable Cross-Origin Resource Sharing (CORS)
 app.use(cors({
     origin: "http://localhost:5173",
    credentials: true
 }));

app.use(cookieParser());

// app.use(express.static(path.join(__dirname, 'public')));
app.use('/uploads', express.static(path.join(__dirname, 'public/uploads')));

// Parse incoming JSON requests
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Import your routers
const indexRouter = require('./routes/index.js');

//app.use(express.static(path.join(__dirname, '../Frontend/dist'))); for server hosting

// Use routers
//app.use('/api', indexRouter); // This handles routes defined in index.js (like /patterns) for server hosting
app.use('/', indexRouter);

/*
app.get((req, res) => {
    res.sendFile(path.join(__dirname, '../Frontend/dist', 'index.html'));
});
for server hosting
 */

// Start the server
app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
});
