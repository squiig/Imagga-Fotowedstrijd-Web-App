const mongoose = require('mongoose')

var targetSchema = new mongoose.Schema({
    user_id: { 
        type: String, 
        required: true 
    }, 
    starttime: { 
        type: String, 
        required: true, 
        maxLength: 64
    },
    endtime: { 
        type: String, 
        required: true 
    }, 
    description: { 
        type: String, 
        required: true, 
    },
    imageData: { 
        type: String, 
        required: true, 
    },
});

mongoose.model('Target', targetSchema)