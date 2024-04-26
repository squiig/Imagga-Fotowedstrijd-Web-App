const express = require('express');
const mongoose = require('mongoose');
const mariadb = require('mariadb');

const app = express();

// Connect to MongoDB (replace with your connection string)
const mongoUri = process.env.MONGO_URL || 'mongodb://localhost:27017/targets';
mongoose.connect(mongoUri)
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.error("Error connecting to MongoDB:", err));

// Connection pool for MariaDB
const pool = mariadb.createPool({
  host: 'maindb', port: 3306, user: 'user', password: 'password', database: 'photo_prestiges'
});

// Define your POST request handler for new data
app.post('/upload', async (req, res) => {
  const Target = require('../models/target'); // Import model within the handler
  const newTarget = new Target({
    user_id: req.body.additionalString.user_id,
    starttime: req.body.additionalString.starttime,
    endtime: req.body.additionalString.endtime,
    description: req.body.additionalString.description,
    imageData: req.body.imageData,
  });

  try {
    // Try writing to MariaDB first
    const result = await pool.getConnection()
      .then(async (connection) => {
        const insertQuery = "INSERT INTO target value (?, ?, ?, ?, ?, ?)";
        const values = [
          null,
          req.body.additionalString.user_id,
          req.body.additionalString.starttime,
          req.body.additionalString.endtime,
          req.body.additionalString.description,
          req.body.imageData,
        ];
        const insertResult = await connection.query(insertQuery, values);
        connection.end();
        return insertResult;
      });
    console.log("Data written to MariaDB");
    res.json({ data: "Written Succesfully to MariaDB", success: true });
  } catch (mariaDBerr) {
    console.error("Error saving data to MariaDB:", mariaDBerr);

    // Fallback to MongoDB if MariaDB fails
    try {
      await newTarget.save();
      console.log("Data saved to MongoDB (fallback)");
      res.json({ data: "Written to MongoDB (Fallback)", success: true });
    } catch (mongoErr) {
      console.error("Error saving data to MongoDB (fallback):", mongoErr);
      res.status(500).json({ message: "Error processing request" });
    }
  }
});

module.exports = app;