// Import the Express framework
const express = require("express");
const app = express();
const port = 3000;

// Load environment variables from .env file
require("dotenv").config();

// Enable Cross-Origin Resource Sharing (CORS)
const cors = require('cors');
app.use(cors());

// Parse incoming JSON requests
app.use(express.json());


const cookieParser = require("cookie-parser");
app.use(cookieParser());

// Import your routers
const indexRouter = require('./routes/index.js');

// Use routers
app.use('/', indexRouter); // This handles routes defined in index.js (like /patterns)

// Start the server
app.listen(port, () => {
    console.log(`✅ Server running at http://127.0.0.1:${port}`);
});
