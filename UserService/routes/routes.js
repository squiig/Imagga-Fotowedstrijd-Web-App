var express = require('express');
var router = express.Router();

router.get('/users', function(req, res, next) {
    res.json({ message: "User service called successfully!" });
  });

module.exports = router;