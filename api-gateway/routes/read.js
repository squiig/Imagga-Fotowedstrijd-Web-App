const express = require('express');
const router = express.Router();
const checkRole = require('../auth/authorization');
const User = require('../models/user');
const createError = require('http-errors');

/**
 * @openapi
 * /targets/user:
 *   get:
 *     summary: Retrieve targets by current user id
 *     description:
 *     responses:
 *       200:
 *         description: A list of targets
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   user_id:
 *                     type: integer
 *                     example: 1
 *                   starttime:
 *                     type: date
 *                     example: 1/1/2000
 *                   endtime:
 *                     type: date
 *                     example: 1/1/2000
 *                   description:
 *                     type: string
 *                     example: Some description
 *                   imageData:
 *                     type: string
 */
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
/**
 * @openapi
 * /active:
 *   get:
 *     summary: Retrieve targets by current user id
 *     description:
 *     responses:
 *       200:
 *         description: A list of targets
 *         content:
 *           application/json:
 *             schema:
 *               type: array
 *               items:
 *                 type: object
 *                 properties:
 *                   user_id:
 *                     type: integer
 *                     example: 1
 *                   starttime:
 *                     type: date
 *                     example: 1/1/2000
 *                   endtime:
 *                     type: date
 *                     example: 1/1/2000
 *                   description:
 *                     type: string
 *                     example: Some description
 *                   imageData:
 *                     type: string
 */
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

module.exports = router;
