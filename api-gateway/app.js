const express = require('express');
const multer = require('multer');
const path = require('path');

const submissionsRouter = require('./routes/submissions');
const targetsRouter = require('./routes/targets');
const usersRouter = require('./routes/users');
const readRouter = require('./routes/read');

const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/submissions', submissionsRouter);
app.use('/targets', targetsRouter);
app.use('/users', usersRouter);
app.use('/read', readRouter);

module.exports = app;
