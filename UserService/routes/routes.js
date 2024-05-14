var express = require('express');
const mongoose = require('mongoose')
const app = express();

//POST targets/upload
app.post('/create', async (req, res) => {
    var target = new Target(
      { 
          id: req.body.body.id, 
          uId: req.body.body.uId, 
          startTime: req.body.body.startTime, 
          endTime: req.body.body.endTime, 
          description: req.body.body.description, 
          image: req.body.file.originalname
      });
  await target
  .save()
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