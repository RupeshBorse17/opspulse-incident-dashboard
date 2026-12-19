const mongoose = require('mongoose');

const incidentSchema = new mongoose.Schema(
    {
        title:{
            type:String,
            required:true,
            trim:true,
        },
        description:{
            type:String,
            required:true,
        },
        serviceName:{
            type:String,
            required:true,
        },
        severity:{
            type:String,
            enum:['LOW','MEDIUM','HIGH'],
            default:'LOW',
        },
        status: {
            type: String,
            enum: ['OPEN', 'IN_PROGRESS', 'RESOLVED'],
            default: 'OPEN',
        },


    },

    {
        timestamps:true,
    }

);

const Incident = mongoose.model('Incident',incidentSchema);
module.exports = Incident;