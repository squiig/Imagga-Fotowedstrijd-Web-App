const express = require('express');
var router = express.Router();

const userService = `http://userservice:${process.env.PORT}`;
const axios = require('axios');

/* GET all users. */
router.get('/', async function(req, res) {
	try {
	  const response = await fetch("http://userservice:" + process.env.PORT + "/users");
	  const result = await response.json();
  
	  console.log(result); // Log for debugging
  
	  // Send the fetched result back to Postman
	  res.json(result);
	} catch (error) {
	  console.error("Error fetching data:", error);
	  // Handle errors gracefully and send an appropriate response
	  res.status(500).json({ message: "Error fetching user data" });
	}
  });
//GET specific Users



module.exports = router;