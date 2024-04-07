var express = require('express');
const mongoose = require('mongoose')
const Target = mongoose.model('Target')
const mariadb = require('mariadb');
const pool = mariadb.createPool({host: 'maindb', port: 3306, user: 'user', password: 'password', database: 'photo_prestiges'});

const app = express();

//POST targets/upload
app.post('/upload', async (req, res) => {
  try {
    const connection = await pool.getConnection(); // Attempt MariaDB connection
    const result = await connection.query("INSERT INTO target value (?, ?, ?, ?, ?, ?)", [
      null,
      req.body.additionalString.user_id,
      req.body.additionalString.starttime,
      req.body.additionalString.endtime,
      req.body.additionalString.description,
      req.body.imageData,
    ]);
    connection.end();

    console.log(result);
    return res.json({ data: "Written to MariaDB Succesfully", success: true });
  } catch (err) {
    console.error("Error connecting to MariaDB:", err);

    // Fallback to Mongoose if MariaDB connection fails
    const newTarget = new Target({
      user_id: req.body.additionalString.user_id,
      starttime: req.body.additionalString.starttime,
      endtime: req.body.additionalString.endtime,
      description: req.body.additionalString.description,
      imageData: req.body.imageData,
    });

    try {
      await newTarget.save();
      console.log("Saved data to MongoDB");
      return res.json({ data: "Written to MongoDB Succesfully (MariaDB failed)", success: true });
    } catch (mongoErr) {
      console.error("Error saving data to MongoDB:", mongoErr);
      res.status(500).json({ message: "Error processing request" });
    }
  }
});
module.exports = app;