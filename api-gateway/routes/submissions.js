const express = require('express');
const multer = require('multer');
const router = express.Router();
const upload = multer(); 

/* POST new submission. */
router.post('/', upload.single('image'), async function(req, res) {

  if (!req.body)
    return res.status(400).send('Cannot POST empty body');

  if (!req.file)
  return res.status(400).send('No File found');

  let dataToSend = {
    image: req.file.buffer.toString('base64'),
    targetId: req.body.targetId,
    userId: req.body.email
  };

  const jsonData = JSON.stringify(dataToSend);

  const url = `http://submissionservice:${process.env.PORT}/`;
  await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json' 
    },
    body: jsonData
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

module.exports = router;
