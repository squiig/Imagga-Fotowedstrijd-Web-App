const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Target = mongoose.model('Target')
const publisher = require('../mqtt/publisher');

// Connect to MongoDB (replace with your connection string)
const mongoUri = process.env.MONGO_URL || 'mongodb://targetdb:27017/targets';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));


router.post('/upload', async (req, res) => {
  let newTarget = new Target({
    user_id: req.body.user,
    starttime: req.body.additionalString.starttime,
    endtime: req.body.additionalString.endtime,
    description: req.body.additionalString.description,
    imageData: req.body.imageData,
  });
  await newTarget.save()
    .then(savedTarget => {
      publisher.publishDirectExchange({ 'target': savedTarget }, "direct_target", "create")
      res.status(201).send("Created target")
    })
    .catch(error => {
      if (error.name === "ValidationError") {
        let errors = {};

        Object.keys(error.errors).forEach((key) => {
          errors[key] = error.errors[key].message;
        });

        return res.status(400).send(errors);
      }
      res.status(500).send("Saving target failed. Error: " + error);
    });

});

router.delete('/delete/:id', async (req, res) => {

  let target = await Target.findOne({ _id: req.params.id })
  if (target == null) {
    res.status(404).send("Target not found.");
    return res;
  }
  if (target.user_id != req.body.uid) {
    res.status(401).send("Not authorized");
    return res;
  }
  (await Target.deleteOne({ _id: req.params.id })
    .then(deletedTarget => {
      if (deletedTarget.acknowledged) {
        publisher.publishDirectExchange({ 'id': req.params.id }, "direct_target", "delete")
        res.status(200).send("Target deleted successfully.");
      } else {
        ;
        res.status(400).send("Deleting target failed.");
      }
    })
    .catch(err => {
      console.log(err);
      res.status(500).send("Deleting target failed.")
    }));

});


module.exports = router;