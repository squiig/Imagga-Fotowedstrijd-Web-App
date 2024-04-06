const express = require('express');
var router = express.Router();

const userService = `http://userservice:${process.env.PORT}`;
const axios = require('axios');

/* GET all users. */
router.get('/', async function(req, res) {
	const response = await fetch("http://userservice:" + process.env.PORT + "/target");
	const movies = await response.json();
	console.log(movies);
  });

//GET specific Users



module.exports = router;