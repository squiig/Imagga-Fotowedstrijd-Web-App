var express = require('express');
var router = express.Router();

const app = express();

app.post('/target', async (req, res) => {
  try {
    const data = await req.json(); // Parse JSON data from request body

    const imageData = data.imageData;
    const additionalString = data.additionalString;

    // Process the image data (decode base64 if needed) and additional string
    console.log("Received image data:", imageData);
    console.log("Received additional string:", additionalString);

    // ... Your processing logic here

    res.json({ message: "Data received successfully!" });
  } catch (error) {
    console.error("Error receiving data:", error);
    res.status(500).json({ message: "Error processing request" });
  }
});



module.exports = router;