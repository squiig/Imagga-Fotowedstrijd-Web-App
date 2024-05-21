var express = require('express');
var router = express.Router();
var multer = require('multer');
var upload = multer();
const submissionServiceUrl = `http://submissionservice:${process.env.PORT}`;

/* POST new submission. */
router.post('/:targetId', upload.single('image'), async (req, res, next) => {
  if (!req.body)
    return res.send('Cannot POST empty body');

  const uri = `/targets/${req.targetId}/submissions`; // this reading of targetId doesn't seem to work

  await fetch(submissionServiceUrl + uri, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify({
      image: req.file.buffer.toString('base64'),
      user: {
        email: req.body.email
      }
    })
  })
    .then(submissionResponse => submissionResponse.text())
    .then(msg => {
      console.log(msg);
      res.send(msg);
    }).catch(err => {
      return res.status(500).send(`Could not submit image for target id ${req.targetId}. Error: ${err}`)
    });
});

module.exports = router;
