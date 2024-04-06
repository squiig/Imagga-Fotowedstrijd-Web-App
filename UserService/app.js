const express = require('express');
const app = express();
const port = process.env.PORT || 3001;

app.use(express.json());
const router = require('./routes/routes.js')
app.use('/', router)

app.listen(port, () => {
    console.log('Server is up on port ' + port);
})
module.exports = app