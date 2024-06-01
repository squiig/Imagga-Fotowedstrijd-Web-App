const express = require('express');
const createError = require('http-errors');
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

  await Target.findById(submission.targetId)
    .then(async function (target) {
      if (!target)
        throw { message: `Target with id:${submission.targetId} could not be found.`, code: 400 };
      else {

        //get imagescore and timescore
        return Promise.all([
          await compareImage.compareImage(target, submission.image),
          timeScore(target)])
          .then(function (resultArray) {
            return resultArray[0] + resultArray[1]
          })


      }
    })
    .then((score) => {
      res.status(200).send({ score: score });
    }).catch((error) => {
      res.status(error.code || 500).send(error);
    });

});

async function deleteSubmission(req, res) {
  await Submission.findById(req.params.submissionId)
    .then(submission => {
      if (req.body.user.email == submission.createdByUser || req.body.user.isAdmin) {
        submission.remove().then(function () {
          res.status(201);
          res.send("Data deleted");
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
}

router.route('/targets/:targetId/submissions/:submissionId').delete(deleteSubmission);

module.exports = router;
