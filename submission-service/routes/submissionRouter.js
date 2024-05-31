const express = require('express');
const createError = require('http-errors');
const Submission = require('../models/submission');
const router = express.Router();
const checkSimilarity = require('../services/similarity');

/*
  Create a new submission for a target.

  Expected body:
  {
    targetId: String,
    image: file,
    user: {
      email: String
    }
  }
*/
router.post('/', async (req, res) => {
  const submission = new Submission({
    targetId: req.body.targetId,
    image: req.body.image,
    createdByUser: req.body.userId
  });

  let score;

  console.log(req.body);

  try {
    score = await checkSimilarity(submission.targetId, submission.image);
  } catch (err) {
    console.error(err);
    res.status(500).send(err);
    return;
  }

  res.status(200).send(score);

  // await fetch(`http://submissionservice:${process.env.PORT}/similarity`, {
  //   body: {
  //     targetId: submission.targetId,
  //     entryImage: submission.image
  //   },
  //   method: "POST",
  //   headers: {
  //     'Content-Type': 'application/json' // Set content type to JSON
  //   },
  // })
  //   .then(response => response.json())
  //   .then(similarityResponse => {
  //     consonle.log('SIMILARITY RESPONSE: ' + similarityResponse);
  //     if (!similarityResponse.body.score) {
  //       return res.status(500).send(`Did not receive a score from the similarity analysis! Error: ${similarityResponse.body.error}`);
  //     }
  //     if (!similarityResponse.ok) {
  //       res.status(500).send(`Similarity request FAILED with status ${similarityResponse.status} ${similarityResponse.statusText}! Error: ${similarityResponse.body.error}`);
  //       return;
  //     }

  //     submission.score = similarityResponse.body.score;
  //     console.log("Retrieved similarity score for submission.");

  //   }).catch(err => {
  //     const msg = "Similarity fetch FAILED: " + err;
  //     console.error(msg);
  //     res.status(500).send(msg);
  //   });

  // await submission.save()
  //   .then(savedSubmission => {
  //     if (savedSubmission != submission)
  //       throw Error("Submission saved, but in an unexpected way: " + savedSubmission);

  //     const msg = "Submission saved successfully: " + savedSubmission;
  //     console.log(mgs);
  //     res.status(200).send(msg);

  //   }).catch(err => {
  //     console.error(err);
  //     res.status(500).send("Submission save FAILED!");
  //     throw err;
  //   });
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
