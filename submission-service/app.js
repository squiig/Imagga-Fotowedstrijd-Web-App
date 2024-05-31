const express = require('express');
const app = express();
const mongoose = require('mongoose');
const mongoUri = process.env.MONGO_URL || 'mongodb://localhost:27017/submissions';
mongoose.connect(mongoUri);
require('./models/submission.js');
require('./models/target.js');
const submissionRouter = require('./routes/submissionRouter.js');
const similarityRouter = require('./routes/similarityRouter.js');

// for parsing application/json
app.use(express.json({ limit: "50mb" }));
app.use(express.json());

app.use('/', submissionRouter, similarityRouter);

const callbacks = require('./Utils/subscribeCallback.js');
const subscriber = require('./mqtt/subscriber');
subscriber.subscribe('direct_target', 'create', callbacks.createTarget);

module.exports = app;
