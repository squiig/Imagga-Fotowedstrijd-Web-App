const express = require('express');
const bodyParser = require('body-parser');
const app = express();
const port = process.env.PORT || 3003;

app.use(bodyParser.json({ limit: "50mb" }))
app.use(express.json());

require('./models/target'); 
require('./models/user'); 

const callbacks = require('./Utils/subscribeCallback')

const subscriber = require('./mqtt/subscriber')
subscriber.subscribe('direct_user', 'create', callbacks.createUser)

const router = require('./routes/routes.js')

app.use('/', router)

module.exports = app