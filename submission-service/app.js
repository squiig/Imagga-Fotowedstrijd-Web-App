const express = require('express');
const app = express();

// Connect to MongoDB (replace with your connection string)
const mongoose = require('mongoose');
const mongoUri = process.env.MONGO_URL || 'mongodb://submissiondb:27017/submissions';
mongoose.connect(mongoUri)
    .then(() => console.log("Connected to MongoDB"))
    .catch((err) => console.error("Error connecting to MongoDB:", err));

app.use(express.json({ limit: "50mb" }));
app.use(express.json());

const submissionRouter = require('./routes/submissionRouter.js');
const similarityRouter = require('./routes/similarityRouter.js');


require('./models/target');
require('./models/submission');
const callbacks = require('./mqtt/subscribeCallback')
const subscriber = require('./mqtt/subscriber')

subscriber.subscribe('direct_target', 'create', callbacks.createTarget)
subscriber.subscribe('direct_target', 'delete', callbacks.deleteTarget)

app.use('/', submissionRouter);
app.use('/similarity', similarityRouter);

module.exports = app;
