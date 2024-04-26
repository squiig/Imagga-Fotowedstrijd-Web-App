const express = require('express');
const mongoose = require('mongoose');
const Target = require('../models/target'); // Import model within the handler
const publisher = require('../mqtt/publisher');

const app = express();

// Connect to MongoDB (replace with your connection string)
const mongoUri = process.env.MONGO_URL || 'mongodb://targetdb:27017/targets';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));


// Define your POST request handler for new data
app.post('/create', async (req, res) => {
  let newTarget = new Target({
    user_id: req.body.additionalString.user_id,
    uId: req.body.additionalString.uId,
    starttime: req.body.additionalString.starttime,
    endtime: req.body.additionalString.endtime,
    description: req.body.additionalString.description,
    imageData: req.body.imageData,
  });
  await newTarget.save()
    .then(savedTarget => {
      pub.publishDirectExchange({ 'target': savedTarget, 'file': req.body.file, 'id': savedTarget._id }, "direct_target", "create")
      res.status(201);
      res.json(savedTarget);
    })
    .catch(err => {
      console.log(err);
      res.status(400);
      res.send("Saving target failed.")
    });

});

module.exports = app;