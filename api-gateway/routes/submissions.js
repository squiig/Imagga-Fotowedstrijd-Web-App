var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer();

/* POST new submission. */
router.post('/:targetId', upload.single('image'), async (req, res, next) => {
  const targetId = req.params.targetId;

  if (!req.body)
    return res.send('Cannot POST empty body');

  const data = {
    image: req.file.buffer.toString('base64'),
    user: {
      email: req.body.email
    }
  };

  await fetch(`http://submissionservice:${process.env.PORT}/targets/${targetId}/submissions`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(data)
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
