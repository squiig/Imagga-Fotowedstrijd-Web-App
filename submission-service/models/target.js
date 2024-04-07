const mongoose = require('mongoose')

var targetSchema = new mongoose.Schema({
    createdByUser: { type: String, required: true }, 
    location: { type: String, required: true },
    image: { type: String, required: true }, 
    description: { type: String, required: true },
});

mongoose.model('Target', targetSchema)