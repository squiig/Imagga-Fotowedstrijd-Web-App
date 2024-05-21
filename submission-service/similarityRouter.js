const express = require('express');
const mongoose = require('mongoose');
const Target = mongoose.model('Target');
const router = express.Router();
const FormData = require('form-data');

/*
  Expected body:
  {
    targetId: Number,
    entryImage: String
  }
*/
router.post('/similarity', async (req, res) => {
  let score = 0;

  let target = await Target.findById(req.body.targetId);
  if (!target) {
    res.json({ service: 'SubmissionService', validationError: `Target with id:${req.body.targetId} could not be found.` });
    return;
  }
  if (target.imageBase64 === req.body.entryImage) {
    res.json({ service: 'SubmissionService', validationError: `Target image cannot be exactly the same as entry image.` });
    return;
  }

  let form = new FormData();
  form.append('image_base64', target.imageBase64);
  form.append('image2_base64', req.body.entryImage);

  let config = {
    method: 'post',
    maxBodyLength: Infinity,
    url: `${process.env.IMAGGA_ENDPOINT}/v2/images-similarity/categories/general_v3`,
    headers: {
      'Authorization': 'Basic ' + process.env.IMAGGA_AUTH,
      ...form.getHeaders()
    },
    data: form
  };

  await axios.request(config)
    .then((response) => {
      score = Math.round(-100 * (response.data.result.distance - 10)) / 100;
      res.json({ score: score });
    })
    .catch((error) => {
      res.json({ service: 'SubmissionService', error: error });
    });
});

module.exports = router;
