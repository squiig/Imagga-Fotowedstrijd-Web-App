const express = require('express');
const multer = require('multer');
const upload = multer();
const jwt = require('jsonwebtoken');

const app = express();


app.post('/register', upload.none(), async function(req, res) {

	console.log("Register body: " + JSON.stringify(req.body))

	fetch("http://userservice:" + process.env.PORT + "/create", {
	method: 'POST',
	headers: {
		'Content-Type': 'application/json' // Set the Content-Type header
	},
	body: JSON.stringify(req.body) // Convert data to JSON string
	})
	.then(result => {
	console.log("result: " + result.status); // Check response status here
	return result.json();
	})
	.then(json => {
	console.log(json);
	res.status(200).send(json);
	})
	.catch(err => {
	console.error(err);
	res.status(500).send(err);
	});

	// res.json(generateToken(result))
  });

app.post('/login',  upload.none(), async function (req, res) {

	const jsonData = JSON.stringify(req.body);
	const response = await fetch("http://userservice:" + process.env.PORT + "/get", {
	  method: 'POST',
	  headers: {
		'Content-Type': 'application/json'
	  },
	  body: jsonData
	});
	const result = await response.text();
	console.log(result)
	res.json(generateToken(result))
});



function generateToken(user) {
const payload = {
	email: user.email,
	userId: user.id
}
const privateKey = process.env.PRIVATE_KEY || "ABCDEFGHIJNKLOMP"
return jwt.sign(payload, privateKey)
}
  
module.exports = app;	

