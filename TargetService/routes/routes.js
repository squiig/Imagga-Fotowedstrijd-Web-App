var express = require('express');
var router = express.Router();

router.get('/target', function(req, res) {
    res.send('helloworld');
  });

module.exports = router;