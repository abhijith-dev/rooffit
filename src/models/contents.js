const { Schema , model   } = require('mongoose');

const contentSchema = new Schema({
    title: { type: String, required: true },
    description : { type: String, required: true },
    contentStatus : { type : String, required: false, default : 'upcoming' },
    media : { type: String, required: true },
} , { timestamps: true });


module.exports = model('contents', contentSchema);