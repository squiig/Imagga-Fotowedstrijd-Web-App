const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3003;

const mongoose = require('mongoose');
const mongoUri = process.env.MONGO_URL || 'mongodb://localhost:27017/targets';
mongoose.connect(mongoUri);
require('./models/target.js');

app.use(bodyParser.json({ limit: "50mb" }))
app.use(express.json());
const router = require('./routes/routes.js')
app.use('/', router)

app.listen(port, () => {
    console.log('Server is up on port ' + port);
})
module.exports = app