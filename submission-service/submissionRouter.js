const express = require('express');
const mongoose = require('mongoose');
const Submission = mongoose.model('Submission');
const router = express.Router();
const multer = require('multer');
const upload = multer();

async function addSimilarityScore(submission) {
  return await fetch("/similarity", {
    body: {
      targetId: submission.targetId,
      entryImage: submission.image
    },
    method: "POST"
  }).then(similarityResponse => {
    submission.score = similarityResponse.score;
    console.log("Retrieved similarity score for submission.");
  }).catch(err => {
    console.error(err);
    throw err;
  });
}

async function saveSubmissionModel(submission) {
  return await submission.save()
    .then(savedSubmission => {
      const savedSuccessfully = (savedSubmission == submission);
      if (savedSuccessfully) console.log("Submission saved successfully.");
      else throw Error("Submission saved, but in an unexpected way: " + savedSubmission);
    }).catch(err => {
      console.error(err);
      throw err;
    });
}

/*
  Expected body:
  {
    image: file,
    user: {
      email: String
    }
  }
*/
async function createSubmission(req, res) {
  console.log("SUBMISSION BODY: " + req.body);

  const submission = new Submission({
    targetId: req.params.targetId,
    image: req.body.image,
    createdByUser: req.body.user.email
  });

  await addSimilarityScore(req, res, submission)
    .then(similarityResponse =>
      (similarityResponse.ok) ? saveSubmissionModel(req, res, submission)
        : res.status(500).send("Error 500: Similarity request failed!"))
    .then(saveResponse => res.status(200).send("Submission saved as expected."))
    .catch(err => res.status(500).send("Error: " + err));
}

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
router.route('/targets/:targetId/submissions').post(upload.single('image'), createSubmission);

module.exports = router;
