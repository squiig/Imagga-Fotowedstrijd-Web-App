const express = require('express');
const multer = require('multer');
const router = express.Router();
const upload = multer();
const checkRole = require('../auth/authorization');

/* POST new submission. */
router.post('/', upload.single('image'), async function (req, res) {

  if (!req.body)
    return res.status(400).send('Cannot POST empty body');

  if (!req.file)
    return res.status(400).send('No File found');

  let dataToSend = {
    image: req.file.buffer.toString('base64'),
    targetId: req.body.targetId,
    userId: req.user._id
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
    .then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = `Could not submit image for target id: ${req.body.targetId}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

/* DELETE submission for currently authenticated user. */
router.delete('/target/:targetId/submission', async function (req, res) {
  const url = `http://submissionservice:${process.env.PORT}/targets/${req.params.targetId}/user/${req.user.email}`;
  await fetch(url, {
    method: 'DELETE'
  })
    .then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = `Could not delete image for target id: ${req.params.targetId}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

/* DELETE all submissions for a given target. */
router.delete('/target/:targetId', checkRole(['admin']), async function (req, res) {
  const url = `http://submissionservice:${process.env.PORT}/targets/${req.params.targetId}`;
  await fetch(url, {
    method: 'DELETE'
  })
    .then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = `Could not delete all images for target id: ${req.params.targetId}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

/* DELETE all submissions for a given user. */
router.delete('/user/:userName', checkRole(['admin']), async function (req, res) {
  const url = `http://submissionservice:${process.env.PORT}/user/${req.params.userName}`;
  await fetch(url, {
    method: 'DELETE'
  })
    .then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = `Could not delete all images for username: ${req.params.userName}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

module.exports = router;
