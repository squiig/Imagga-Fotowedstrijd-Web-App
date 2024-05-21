const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
const router = require('./routes/routes.js')
app.use('/', router)

module.exports = app