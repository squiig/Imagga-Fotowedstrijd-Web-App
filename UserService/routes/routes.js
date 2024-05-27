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

  console.log(req.body)

  console.log("create users called for "+ req.body.email + " " + req.body.password )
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

app.post('/get', async (req, res) => {
  console.log(req);
  var user = await User.findOne({ email: req.body.email})
  console.log("get users called for "+ req.body.email + " " + req.body.password )
  if (!user) {
    console.log("No user found " + req.body.email + " Invalid email or password")
    res.err("Invalid email or password")
  }
  console.log("found user "+ user.email + " " + user.password )

  const isValid = req.body.password == user.password
	if (!isValid) {
    console.log("password incorect " + req.body.password + " Invalid email or password")
	  res.err("Invalid email or password")
	return
	}

  res.json(user)
.catch(err => {
        console.log(err); 
        res.status(400);
        res.send("Fetching user failed")
    });

});





module.exports = app;