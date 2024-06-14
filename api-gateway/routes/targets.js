const express = require('express');
const multer = require('multer');
const router = express.Router();
const upload = multer();
const User = require('../models/user');
const checkRole = require('../auth/authorization');
const mongoose = require('mongoose');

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
      const msg = `Could not submit target. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});

router.delete('/delete/:id', async function (req, res) {

  let dataToSend = {
    uid: req.user._id
  };
  const jsonData = JSON.stringify(dataToSend);
  await fetch("http://targetservice:" + process.env.PORT + "/delete/" + req.params.id, {
    method: 'DELETE',
    body: jsonData
  }).then(response => {
    res.status(200).send(response);
  }).catch(err => {
    const msg = `Could not delete target. Error: ${err}`;
    console.error(msg);
    res.status(500).json({ message: msg, error: err });
  });
});

/* DELETE all targets for a given user, by email or id. */
router.delete('/user/:user', checkRole(['admin']), async function (req, res) {
  let userId;
  try {
    if (mongoose.Types.ObjectId.isValid(req.params.user)) {
      userId = req.params.user;
    } else {
      await User.findOne({ email: req.params.user }).then((user) => {
        userId = user._id;
      });
    }
  } catch (err) {
    res.status(404).send("User not found. Please supply a valid user id or email.");
    return;
  }

  if (!userId) {
    res.status(404).send("User not found.");
    return;
  }

  const url = `http://targetservice:${process.env.PORT}/user/${userId}`;
  await fetch(url, {
    method: 'DELETE'
  })
    .then(response => response.text())
    .then(msg => {
      res.status(200).json(msg);
    }).catch(err => {
      const msg = `Could not delete all targets for user: ${req.params.user}. Error: ${err}`;
      console.error(msg);
      res.status(500).json({ message: msg, error: err });
    });
});


module.exports = router;
