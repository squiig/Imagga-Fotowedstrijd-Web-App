var express = require('express');
var router = express.Router();
const Target = require('../models/target');

/* GET targets listing. */
router.get('/active', async function (req, res) {
  let targets = await Target.find({ 
    "starttime": {
      $gte: new Date().toISOString()
    },
    "endtime": {
      $lte: new Date().toISOString()
    }});

  res.json(targets)
});


module.exports = router;
