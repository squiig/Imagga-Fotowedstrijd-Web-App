const express = require('express');

const app = express();

/* Post target */
app.get('/targets/:targetId', async function (req, res) {

  await fetch("http://readservice:" + process.env.PORT + "/targets/" + req.params.targetId, {
    method: 'GET'
  }).then(result => {
    console.log("result: " + result.body);
    return result.json();
  }).then(json => {
    console.log(json);
    res.status(200).send(json);
  }).catch(err => {
    console.error(err);
    res.status(500).send(err);
  });

  // const result = response.json();
  // res.send(result);
});

app.get('/targets', async function (req, res) {

  await fetch("http://readservice:" + process.env.PORT + "/targets", {
    method: 'GET'
  }).then(result => {
    console.log("result: " + result.body);
    return result.json();
  }).then(json => {
    console.log(json);
    res.status(200).send(json);
  }).catch(err => {
    console.error(err);
    res.status(500).send(err);
  });

});

module.exports = app;
