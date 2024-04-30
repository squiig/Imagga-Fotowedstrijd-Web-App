const express = require('express');
const multer = require('multer');

const app = express();
const upload = multer(); 

/* Post target */
app.post('/', upload.single('image'), async function(req, res) {

  let dataToSend = {
    imageData: req.file.buffer.toString('base64'),
    additionalString: req.body
  };

  const jsonData = JSON.stringify(dataToSend);
  
  console.log("target route called");
  const response = await fetch("http://targetservice:" + process.env.PORT + "/upload", {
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