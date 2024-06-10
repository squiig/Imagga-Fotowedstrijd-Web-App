const express = require('express');

const mongoose = require('mongoose');

const mongoUri = process.env.MONGO_URL || 'mongodb://gatewaydb:27017/users';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

const passport = require('./auth/passport.js');

const submissionsRouter = require('./routes/submissions');
const targetsRouter = require('./routes/targets');
const authcRouter = require('./auth/authenticationRouter.js');
const readRouter = require('./routes/read');
const userRouter = require('./routes/user');

const app = express();

app.use(express.json({ limit: "50mb" }));
app.use(express.json());
app.use(passport.initialize());

app.use('/', authcRouter);
app.use('/submissions', passport.authenticate('jwt', { session: false }), submissionsRouter);
app.use('/targets', passport.authenticate('jwt', { session: false }), targetsRouter);
app.use('/read', passport.authenticate('jwt', { session: false }), readRouter);
app.use('/user', passport.authenticate('jwt', { session: false }), userRouter);

module.exports = app;
