const express = require('express');
const router = express.Router();
const checkRole = require('../auth/authorization');
const User = require('../models/user');
const createError = require('http-errors');

/* GET target for currently authenticated user. */
router.get('/targets/user', async function (req, res) {

  const response = await fetch("http://readservice:" + process.env.PORT + "/targets/get/" + req.user._id, {
    method: 'GET',
  });

  if (!response.ok) {
    throw createError(response.status, response.statusText, { body: await response.text() });
  }
  const result = await response.json();
  res.status(response.status).json(result);
});

/* GET all active targets. */
router.get('/targets/active', async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/targets/active", {
    method: 'GET'
  }).then(async (response) => {
    if (!response.ok) {
      throw createError(response.status, response.statusText, { body: await response.text() });
    }
    return response.json();
  }).then(json => {
    res.status(200).send(json);
  }).catch(err => {
    console.error(err);
    res.status(500).send(err);
  });
});

/* GET all submissions of target. */
router.get('/submissions/target/:id', async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/submissions/get/" + req.params.id + "/" + req.user._id, {
    method: 'GET'
  }).then(async (response) => {
    if (!response.ok) {
      throw createError(response.status, response.statusText, { body: await response.text() });
    }
    return response.json();
  }).then(json => {
    res.status(200).send(json);
  }).catch(err => {
    console.error(err);
    res.status(500).send(err);
  });
});

/** GET all users. */
router.get('/users', checkRole(['admin']), async function (req, res) {
  await User.find({}).exec()
    .then(users => {
      res.status(200).send(users);
    }).catch(err => {
      console.error(err);
      res.status(500).send(err);
    });
});

/** GET inactive targets. */
router.get('/targets/inactive', checkRole(['admin']), async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/targets/inactive", {
    method: 'GET'
  })
    .then(async (response) => {
      if (!response.ok) {
        throw createError(response.status, response.statusText, { body: await response.text() });
      }
      return response.json();
    })
    .then(json => {
      res.status(200).send(json);
    }).catch(err => {
      console.error(err);
      res.status(500).send(err);
    });
});

/** GET all targets. */
router.get('/targets', checkRole(['admin']), async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/targets", {
    method: 'GET'
  })
    .then(async (response) => {
      if (!response.ok) {
        throw createError(response.status, response.statusText, { body: await response.text() });
      }
      return response.json();
    })
    .then(json => {
      res.status(200).send(json);
    }).catch(err => {
      console.error(err);
      res.status(500).send(err);
    });
});

/** GET own submission for target. */
router.get('/submission/target/:id/user', async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/submissions/target/" + req.params.id + "/user/" + req.user._id, {
    method: 'GET'
  })
    .then(async (response) => {
      if (!response.ok) {
        throw createError(response.status, response.statusText, { body: await response.text() });
      }
      return response.json();
    })
    .then(json => {
      res.status(200).send(json);
    }).catch(err => {
      console.error(err);
      res.status(500).send(err);
    });
});



module.exports = router;
