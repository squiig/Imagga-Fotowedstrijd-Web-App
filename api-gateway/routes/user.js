const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const User = require('../models/user');

/* DELETE current user */
router.delete('/deleteAccount', async function (req, res) {

  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      res.status(404).send("User not found");
      return;
    }
    await user.remove();
    res.status(200).send("User deleted");
  } catch (err) {
    console.error(err);
    res.status(500).send("An error occurred while deleting the user.");
  }
});

module.exports = router;
