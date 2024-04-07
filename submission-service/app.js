const express = require('express');
const app = express();
const cors = require("cors");
const bodyParser = require('body-parser');
const multer = require('multer');
const upload = multer();
const port = process.env.PORT || 3000;
const mongoose = require('mongoose');
const mongoUri = process.env.MONGO_URL || 'mongodb://localhost:27017/submissions';
mongoose.connect(mongoUri);
require('./models/submission.js')
require('./models/target.js');
const router = require('./router.js')

app.use(cors());
app.use(express.json());

// for parsing application/json
app.use(bodyParser.json({ limit: "50mb" }))

app.use(upload.array());
app.use(express.static('public'));

app.use('/', router)

app.listen(port, () => {
    console.log('Server is up on port ' + port);
})

module.exports = app
