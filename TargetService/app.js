const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3003;

app.use(bodyParser.json({ limit: "50mb" }))
app.use(express.json());
const router = require('./routes/routes.js')

app.use('/', router)

console.log("app.js")

module.exports = app