var express = require('express');
var router = express.Router();
const Target = require('../models/target');

/* GET targets listing. */
router.get('/', function (req, res, next) {
  res.send('list of targets');
});

/* GET targets listing. */
router.get('/:targetId', function (req, res, next) {
  res.status(200);
  // res.send("hoi");
  res.json({
    target: "mooie target"
  });
});

module.exports = router;
