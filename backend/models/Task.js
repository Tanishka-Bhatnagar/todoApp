const mongoose = require('mongoose');
const { Schema } = mongoose;

const UserTask = new Schema({
    task_title:{
        type: String, required: true
    },
    description:{
        type:String, required: true, unique: true
    },
    priority:{
        type:String, default:"Normal"
    },
    date:{
        type:Date, default: Date.now
    },
});

module.exports = mongoose.model('tasks', UserTask);