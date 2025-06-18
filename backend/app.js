// Import the Express framework
const express = require("express");
const app = express();
const cookieParser = require("cookie-parser");
const port = 3000;
const cors = require('cors');
const path = require('path');

const db = require('./services/database.js')

// Load environment variables from .env file
require("dotenv").config();

// Enable Cross-Origin Resource Sharing (CORS)
app.use(cors({
    origin: "http://localhost:5173",
    credentials: true
}));
app.use(cookieParser());

app.use(express.static(path.join(__dirname, 'public')));

// Parse incoming JSON requests
app.use(express.json());



// Import your routers
const indexRouter = require('./routes/index.js');

// Use routers
app.use('/', indexRouter); // This handles routes defined in index.js (like /patterns)

// Start the server
app.listen(port, () => {
    console.log(`✅ Server running at http://localhost:${port}`);
});
