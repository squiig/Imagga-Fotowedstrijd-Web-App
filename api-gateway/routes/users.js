const express = require('express');
const multer = require('multer');

const app = express();
const upload = multer(); 


/* GET users listing. */
app.post('/', upload.none(), async function(req, res) {

	const jsonData = JSON.stringify(req.body);
	const response = await fetch("http://userservice:" + process.env.PORT + "/create", {
	  method: 'POST', // Specify POST method for sending data
	  headers: {
		'Content-Type': 'application/json' // Set content type to JSON
	  },
	  body: jsonData
	});
  
	const result = await response.text();
	res.json(result);
  });
  
  module.exports = app;	