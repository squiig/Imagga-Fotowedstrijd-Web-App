const express = require('express');
const router = express.Router();
const checkRole = require('../auth/authorization');
const User = require('../models/user');
const createError = require('http-errors');

router.get('/targetbyid', async function (req, res) {

  const response = await fetch("http://readservice:" + process.env.PORT + "/targets/get/" + req.user._id, {
    method: 'GET',
  });

  if (!response.ok) {
    throw createError(response.status, response.statusText, { body: await response.text() });
  }
  const result = await response.json();
  res.status(response.status).json(result);
});

router.get('/active', async function (req, res) {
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

router.get('/submissionsbyid/:id', async function (req, res) {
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
router.get('/inactive', checkRole(['admin']), async function (req, res) {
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

/** GET scrore for target. */
router.get('/score/:id', async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/submissions/score/" + req.params.id + "/" + req.user._id, {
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

/** GET scores for target. */
router.get('/scores/:id', async function (req, res) {
  await fetch("http://readservice:" + process.env.PORT + "/submissions/scores/" + req.params.id + "/" + req.user._id, {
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
