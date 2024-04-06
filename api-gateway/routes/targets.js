var express = require('express');
var router = express.Router();

/* GET users listing. */
router.post('/', async function(req, res) {
  const imageData = "imagedata"
  const additionalString = "This is some additional information";

  const dataToSend = {
    imageData: imageData,
    additionalString: additionalString
  };

  const jsonData = JSON.stringify(dataToSend);


  const response = await fetch("http://targetservice:" + process.env.PORT + "/target", {
    method: 'POST', // Specify POST method for sending data
    headers: {
      'Content-Type': 'application/json' // Set content type to JSON
    },
    body: jsonData
  });

  const result = await response.text();
  console.log(result);
});

module.exports = router;