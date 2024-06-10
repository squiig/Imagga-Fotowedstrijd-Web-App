const express = require('express');
const publisher = require('../mqtt/publisher');
const Submission = require('../models/submission');
const Target = require('../models/target');
const router = express.Router();

// const checkSimilarity = require('../services/similarity');
const compareImage = require('../services/tagMatcher');
const timeScore = require('../services/timeScore');

router.post('/', async (req, res) => {

  const submission = new Submission({
    targetId: req.body.targetId,
    image: req.body.image,
    createdByUser: req.body.userId,
    score: 0
  });

  const time = new Date();
  const target = await Target.findById(submission.targetId).exec();
  if (target.endtime < time) {
    res.status(400).send("Target is already finished");
    return;
  }

  await Target.findById(submission.targetId)
    .then(async (target) => {
      if (!target) throw { message: `Target with id:${submission.targetId} could not be found.`, code: 400 };

      //get imagescore and timescore
      return await Promise.all([
        compareImage.compareImage(target, submission.image),
        timeScore(target)
      ]).then(function (resultArray) {
        return resultArray[0] + resultArray[1]
      });
    })
    .then((score) => {
      submission.score = score
    })
    .then(() => submission.save())
    .then(savedSubmision => {
      publisher.publishDirectExchange({ 'submission': savedSubmision }, "direct_submission", "create")
      res.status(201);
      res.send("Created submission")
    })
    .catch(error => {
      if (error.name === "ValidationError") {
        let errors = {};
        Object.keys(error.errors).forEach((key) => {
          errors[key] = error.errors[key].message;
        });
        return res.status(400).send(errors);
      }
      res.status(500).send("Saving submission failed.");
    });
});

router.delete('/targets/:targetId/submissions/:submissionId', async (req, res) => {
  await Submission.findById(req.params.submissionId)
    .then(submission => {
      if (req.body.user.email == submission.createdByUser || req.body.user.isAdmin) {
        submission.remove().then(function () {
          res.status(201).send("Data deleted");
        }).catch(err => {
          console.log(err);
          res.status(400);
          res.send("Removing submission failed.");
        });
      } else {
        res.status(403);
        res.send("Forbidden");
      }
    }).catch(e => {
      res.status(400);
      res.send("BadRequest - Submission not found");
      console.log(e);
      console.log("Submission not found");
    });
});

module.exports = router;
