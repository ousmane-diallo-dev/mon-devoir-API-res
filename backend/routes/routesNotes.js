const { ajouterNotes, lireNotesTous, lireNotes, modifierNotes, supprimerNotes} = require('../controllers/controllerNotes');
const express = require('express');
const router = express.Router();

router.post('/', ajouterNotes);
router.get('/', lireNotesTous);
router.get('/:id', lireNotes)
router.put('/:id', modifierNotes);
router.delete('/:id', supprimerNotes);


module.exports = router;