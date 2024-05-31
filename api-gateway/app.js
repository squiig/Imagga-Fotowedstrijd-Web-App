const express = require('express');
const path = require('node:path');

const mongoose = require('mongoose');
require('./models/user');

const mongoUri = process.env.MONGO_URL || 'mongodb://userdb:27017/users';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

const passport = require('./auth/passport.js');

const submissionsRouter = require('./routes/submissions');
const targetsRouter = require('./routes/targets');
const usersRouter = require('./auth/users');
const readRouter = require('./routes/read');

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.json());
app.use(passport.initialize());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/users', usersRouter);
app.use('/submissions', passport.authenticate('jwt', { session: false }), submissionsRouter);
app.use('/targets', passport.authenticate('jwt', { session: false }), targetsRouter);
app.use('/read', passport.authenticate('jwt', { session: false }), readRouter);

module.exports = app;
