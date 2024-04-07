var express = require('express');
const mongoose = require('mongoose')
const mariadb = require('mariadb');
const pool = mariadb.createPool({host: 'maindb', port: 3306, user: 'user', password: 'password', database: 'photo_prestiges'});

const app = express();

//POST targets/upload
app.post('/create', async (req, res) => {
    pool.getConnection()
      .then(async conn => {
        const result = await conn.query("INSERT INTO user value (?, ?, ?, ?)", [null, req.body.name, req.body.email, req.body.password]);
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