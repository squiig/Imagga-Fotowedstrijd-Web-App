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

/** DELETE a user's submission on a given target. */
router.delete('/targets/:targetId/user/:userName', async (req, res) => {
  await Submission.find({ targetId: req.params.targetId, createdByUser: req.params.userName })
    .then(submission => submission.remove())
    .then(() => {
      res.status(200).send("Data deleted");
    }, (err) => {
      console.error(err);
      res.status(500).send("Removing submission failed.");
    }).catch(e => {
      res.status(404).send("BadRequest - Submission not found");
      console.log(e);
      console.log("Submission not found");
    });
});

/** DELETE all submissions for a given target. */
router.delete('/targets/:targetId', async (req, res) => {
  await Submission.find({ targetId: req.params.targetId })
    .then(submission => submission.remove())
    .then(() => {
      res.status(200).send("All target submissions deleted for target id: " + req.params.targetId);
    }, (err) => {
      console.error(err);
      res.status(500).send("Removing submissions failed.");
    }).catch(e => {
      res.status(404).send("BadRequest - Submission not found");
      console.log(e);
      console.log("No submissions found for target id: " + req.params.targetId);
    });
});

/* DELETE all submissions for a given user. */
router.delete('/user/:userName', async (req, res) => {
  await Submission.find({ createdByUser: req.params.userName })
    .then(submission => submission.remove())
    .then(() => {
      res.status(200).send("All submissions deleted for user: " + req.params.userName);
    }, (err) => {
      console.error(err);
      res.status(500).send("Removing submissions failed.");
    }).catch(e => {
      res.status(404).send("BadRequest - Submission not found");
      console.log(e);
      console.log("No submissions found for user: " + req.params.userName);
    });
});

module.exports = router;
