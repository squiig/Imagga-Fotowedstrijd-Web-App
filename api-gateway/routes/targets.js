const express = require('express');
const multer = require('multer');
const router = express.Router();
const upload = multer(); 


router.post('/', upload.single('image'), async function(req, res) {


  if (!req.body)
  return res.status(400).send('Cannot POST empty body');

  if (!req.file)
    return res.status(400).send('No File found');

  let dataToSend = {
    imageData: req.file.buffer.toString('base64'),
    additionalString: req.body,
    user: req.user._id
  };

  const jsonData = JSON.stringify(dataToSend);
  const response = await fetch("http://targetservice:" + process.env.PORT + "/upload", {
    method: 'POST', 
    headers: {
      'Content-Type': 'application/json' 
    },
    body: jsonData
  });

  const result = await response.text();
  res.status(response.status).json(result);
});


router.get('/get', async function(req, res) {

  req.user._id
  const response = await fetch("http://targetservice:" + process.env.PORT + "/get/" + req.user._id, {
    method: 'GET', 
  });

  const result = await response.json();
  res.status(response.status).json(result);
});

router.delete('/delete/:id', async function(req, res) {

  let dataToSend = {
    user: req.user._id
  };
  const jsonData = JSON.stringify(dataToSend);
  const response = await fetch("http://targetservice:" + process.env.PORT + "/delete/" + req.params.id, {
    method: 'DELETE', 
    headers: {
      'Content-Type': 'application/json'  
    },
    body: jsonData
  });
  const result = await response.text();
  res.status(response.status).json(result);
});


module.exports = router;