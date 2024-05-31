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

  const target = await Target.findById(req.body.targetId);
  if (!target) {
    res.status(400).json({ service: 'SubmissionService', error: `Target with id:${req.body.targetId} could not be found.` });
    return;
  }
  if (target.imageBase64 === req.body.entryImage) {
    res.status(400).json({ service: 'SubmissionService', error: `Target image cannot be exactly the same as entry image.` });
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
      res.status(200).json({ score: score });
    })
    .catch((error) => {
      res.status(500).json({ service: 'SubmissionService', error: error });
    });
});

module.exports = router;
