var express = require('express');
const mongoose = require('mongoose')
const app = express();
const User = require('../models/user'); // Import model within the handler
const publisher = require('../mqtt/publisher');



// Connect to MongoDB (replace with your connection string)
const mongoUri = process.env.MONGO_URL || 'mongodb://userdb:27017/users';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));


//POST targets/upload
app.post('/create', async (req, res) => {
    var user = new User(
      { 
          id: req.body.id, 
          email: req.body.email, 
          password: req.body.password
      });
  await user
  .save()
  .then(savedUser => {
        publisher.publishDirectExchange({ 'user': savedUser, 'file': req.body.file, 'id': savedUser._id }, "direct_user", "create")
    res.status(201);
    res.json(savedUser);
  })
  .catch(err => {
          console.log(err); 
          res.status(400);
          res.send("Saving target failed.")
      });

});





module.exports = app;