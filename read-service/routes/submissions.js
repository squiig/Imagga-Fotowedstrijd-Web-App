var express = require('express');
var router = express.Router();
const Submission = require('../models/submission');
const Target = require('../models/target');


//TODO: Moet Nog auth op
/* GET submissions listing. */
router.get('/get/:id/:uid', async (req, res) => {
  let target = await Target.findOne({ _id: req.params.id })
  if (target == null) {
    res.status(404).send("Target not found.");
    return res;
  }
  if (target.user_id != req.params.uid) {
    res.status(403).send("Not authorized");
    return res;
  }
  let submission = await Submission.find({ targetId: req.params.id })
  res.json(submission)
});

/* GET score of target. */
router.get('/score/:id/:uid', async (req, res) => {
  let target = await Target.findOne({ _id: req.params.id })
  if (target == null) {
    res.status(404).send("Target not found.");
    return res;
  }

  let submission = await Submission.findOne({ targetId: req.params.id, createdByUser: req.params.uid })
  if (submission == null) {
    res.status(404).send("No submission found.");
    return res;
  }
  res.json(submission)
});

/* GET score of target. */
router.get('/scores/:id/:uid', async (req, res) => {
  let target = await Target.findOne({ _id: req.params.id })
  if (target == null) {
    res.status(404).send("Target not found.");
    return res;
  }
  if (target.user_id != req.params.uid) {
    res.status(403).send("Not authorized");
    return res;
  }

  let submission = await Submission.find({ targetId: req.params.id}, 'createdByUser image score')
  res.json(submission)
});

module.exports = router;
