var express = require('express');
var router = express.Router();

/* GET users listing. */
router.get('/', async function(req, res) {
  const response = await fetch("http://targetservice:" + process.env.PORT + "/target");
  const movies = await response.json();
  console.log(movies);
});

module.exports = router;