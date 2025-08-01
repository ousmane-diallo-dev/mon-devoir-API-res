const Notes = require('../models/Notes');

exports.ajouterNotes = async (req, res,next) =>{

    try{
    const ajouter = new Notes(req.body);
    await ajouter.save();
    res.status(201).send(ajouter);
    }catch(error){
       next(error)
    }
};

exports.lireNotesTous = async (req, res, next) =>{

    try {
        const lire = await Notes.find();
        res.status(200).send(` Listes des notes: ${lire}`);
    } catch (error) {
            next(error)
    }
};

exports.lireNotes = async (req, res, next) =>{

    try {
        const lire = await Notes.findById(req.params.id);
        res.status(200).send(` Listes des notes: ${lire}`);
    } catch (error) {
            next(error)
    }
};

exports.modifierNotes = async (req, res, next) =>{

    try {
        const modifier = await Notes.findByIdAndUpdate(req.params.id, req.body, {new: true});
        res.status(200).send(`Modification avec succès: ${modifier}`);
    } catch (error) {
        next(error)
    }
};

exports.supprimerNotes = async (req, res, next) =>{

    try {
        const supprimer = await Notes.findByIdAndDelete(req.params.id);
        res.status(200).send(`Suppression avec succès! ${supprimer}`);
    } catch (error) {
        next(error)
    }
};