const express = require('express');
const app = express();
const cors = require("cors");
var bodyParser = require('body-parser');
var multer = require('multer');
var upload = multer();
const port = process.env.PORT || 3016;

//const router = require('./routes.js')
app.use(cors());
//app.use(express.json());

// for parsing application/json
app.use(bodyParser.json({ limit: "50mb" }))

app.use(upload.array());
app.use(express.static('public'));

//app.use('/', router)

app.listen(port, () => {
    console.log('Server is up on port ' + port);
})

module.exports = app
