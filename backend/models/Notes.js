const mongoose = require('mongoose');

const modeles = new mongoose.Schema({
    Nom:{type : String, required: true},
    Departement: {type : String, required: true},
    Cours : {type: String, required: true},
    Notes: {type: Number, required: true},
    Date: {type: Date, default:Date.now},
});

const Notes = mongoose.model('Notes', modeles);
module.exports = Notes;     