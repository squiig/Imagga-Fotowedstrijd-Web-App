const mongoose = require('mongoose')

var targetSchema = new mongoose.Schema({
    createdByUser: { 
        type: String, 
        required: true 
    }, 
    location: { 
        type: String, 
        required: true, 
        maxLength: 64
    },
    image: { 
        type: String, 
        required: true 
    }, 
    description: { 
        type: String, 
        required: true, 
        maxLength: 256
    },
});

mongoose.model('Target', targetSchema)