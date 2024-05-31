const express = require('express');
const mongoose = require('mongoose');
const Submission = mongoose.model('Submission');
const router = express.Router();
const submissionServiceUrl = `http://submissionservice:${process.env.PORT}`;

/*
  Expected body:
  {
    image: file,
    user: {
      email: String
    }
  }
*/

router.post('/targets/:targetId/submissions', async (req, res, next) => {
  const submission = new Submission({
    targetId: req.params.targetId,
    image: req.body.image,
    createdByUser: req.body.user.email
  });

  res.status(200).send("HALLO");
  return;

  await fetch(submissionServiceUrl + "/similarity", {
    body: {
      targetId: submission.targetId,
      entryImage: submission.image
    },
    method: "POST"
  }).then(similarityResponse => {
    if (!similarityResponse.body.score) {
      res.status(500).send(`Did not receive a score from the similarity analysis! Error: ${similarityResponse.body.error}`);
      return;
    }
    if (!similarityResponse.ok) {
      res.status(500).send(`Similarity request FAILED with status ${similarityResponse.status} ${similarityResponse.statusText}! Error: ${similarityResponse.body.error}`);
      return;
    }

    submission.score = similarityResponse.body.score;
    console.log("Retrieved similarity score for submission.");

  }).catch(err => {
    const msg = "Similarity fetch FAILED: " + err;
    console.error(msg);
    res.status(500).send(msg);
  });

  await submission.save()
    .then(savedSubmission => {
      if (savedSubmission != submission)
        throw Error("Submission saved, but in an unexpected way: " + savedSubmission);

      const msg = "Submission saved successfully: " + savedSubmission;
      console.log(mgs);
      res.status(200).send(msg);

    }).catch(err => {
      console.error(err);
      res.status(500).send("Submission save FAILED!");
      throw err;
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
