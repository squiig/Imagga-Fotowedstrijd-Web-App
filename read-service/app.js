var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');

var indexRouter = require('./routes/index');
var usersRouter = require('./routes/users');
var submissionsRouter = require('./routes/submissions');
var targetsRouter = require('./routes/targets');

const mongoose = require('mongoose');
const mongoUri = process.env.MONGO_URL || 'mongodb://readservicedb:27017/read';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));


var app = express();

require('./models/target'); 
require('./models/user'); 
require('./models/submission'); 

const callbacks = require('./Utils/subscribeCallback')
const subscriber = require('./mqtt/subscriber')
subscriber.subscribe('direct_user', 'create', callbacks.createUser)
subscriber.subscribe('direct_target', 'create', callbacks.createTarget)
subscriber.subscribe('direct_submission', 'create', callbacks.createTarget)

app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/submissions', submissionsRouter);
app.use('/targets', targetsRouter);

module.exports = app;
