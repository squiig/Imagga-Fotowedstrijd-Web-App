var express = require('express');
const mongoose = require('mongoose')
const Target = mongoose.model('Target')
const mariadb = require('mariadb');
const pool = mariadb.createPool({host: 'maindb', port: 3306, user: 'user', password: 'password', database: 'photo_prestiges'});

const app = express();

//POST targets/upload
app.post('/upload', async (req, res) => {
    pool.getConnection()
      .then(async conn => {
        const result = await conn.query("INSERT INTO target value (?, ?, ?, ?, ?, ?)", [null, req.body.additionalString.user_id, req.body.additionalString.starttime, req.body.additionalString.endtime, req.body.additionalString.description, req.body.imageData]);
        conn.end();

        return { data: "Written Succesfully", success: true };
      })
      .then(response => res.json(JSON.stringify(response)))
      .catch(err => {
        console.error("Error receiving data:", err);
        res.status(500).json({ message: "Error processing request" });
      });

});





module.exports = app;