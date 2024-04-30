const express = require('express');

const app = express();

/* Post target */
app.get('/targets/:targetId', async function (req, res) {

  await fetch("http://readservice:" + process.env.PORT + "/targets/" + req.params.targetId, {
    method: 'GET'
  }).then(result => {
    console.log(result.body);
    res.status(200).json(result.json());
  }).catch(err => {
    console.error(err);
    res.status(500).send(err);
  });

  // const result = response.json();
  // res.send(result);
});

module.exports = app;
