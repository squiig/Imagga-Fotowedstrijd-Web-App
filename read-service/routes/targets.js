var express = require('express');
var router = express.Router();
const Target = require('../models/target');


/* GET targets listing by id. */
router.get('/get/:id', async (req, res) => {
  let targets = await Target.find({ user_id: req.params.id })
  res.json(targets)
});

/* GET active targets listing. */
router.get('/active', async function (req, res) {
  console.log(new Date().toISOString())
  let targets = await Target.find({
    "starttime": {
      $gt: new Date().toISOString()
    },
    "endtime": {
      $lte: new Date().toISOString()
    }
  });

  res.json(targets);
});


module.exports = router;
