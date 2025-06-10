
// Import the Express framework
// manages middle ware its framework for node.js
const express = require("express");
// Create an instance of an Express application
const app = express();
// Define the port where the server will listen for requests
const port = 3000;

require("dotenv").config();

const db = require('./services/database.js')

app.use(express.json());

const indexRouter = require ('./routes/index.js')

const cors = require('cors');
app.use(cors());

app.use('/', indexRouter);



app.listen(port, () => {
    console.log(`Server running on http://127.0.0.1:${port}`);
});
