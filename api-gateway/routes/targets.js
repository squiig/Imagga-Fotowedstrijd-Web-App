const express = require('express');
const multer = require('multer');
const router = express.Router();
const upload = multer();


router.post('/', upload.single('image'), async function (req, res) {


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
  await fetch("http://targetservice:" + process.env.PORT + "/upload", {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: jsonData
  }).then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = err;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
  });

  router.delete('/delete/:id', async function (req, res) {

    let dataToSend = {
      uid: req.user._id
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