var express = require('express');
var router = express.Router();

router.get('/users', function(req, res, next) {
    res.send('user service');
  });

module.exports = router;