// models/task.js
const mongoose = require('mongoose');


const taskSchema = new mongoose.Schema({
    taskName: {
        type:String,
        required:true,
    },
    description:{
        type: String,
        required: true,
    },
    userId:{
        type:String,
        require:true
    },
    completed: {
        type: Boolean,
        default: false
    },
    createdAt: {
        type: Date,
        default: Date.now 
    }
});


module.exports = mongoose.model('tasks', taskSchema);