var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer();

/* POST new submission. */
router.post('/', upload.single('image'), async (req, res) => {
  const targetId = req.body.targetId;

  if (!req.body)
    return res.status(400).send('Cannot POST empty body');

  console.log('req body: ' + req.body);

  const data = JSON.stringify({
    targetId: targetId,
    image: req.file.buffer.toString('base64'),
    userId: req.body.email
  });

  const url = `http://submissionservice:${process.env.PORT}/`;
  await fetch(url, {
    method: 'POST',
    body: data
  })
    .then(submissionResponse => submissionResponse.text())
    .then(msg => {
      console.log(msg);
      res.status(200).send(msg);
    }).catch(err => {
      const msg = `Could not submit image for target id: ${targetId}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

app.post('/', upload.single('image'), async function (req, res) {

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

module.exports = router;
