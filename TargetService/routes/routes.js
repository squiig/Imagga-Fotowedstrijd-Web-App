var express = require('express');

const app = express();

//POST targets/upload
app.post('/upload', async (req, res) => {
  try {
    
    console.log("Received image data:", req.body.imageData);
    console.log("Received additional string:", req.body.additionalString);

    // ... Your processing logic here


    res.json({ message: "Data received successfully!" });
  } catch (error) {
    console.error("Error receiving data:", error);
    res.status(500).json({ message: "Error processing request" });
  }
});





module.exports = app;