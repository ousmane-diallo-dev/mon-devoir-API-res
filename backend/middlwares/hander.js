module.exports = (err, req, res, next) =>{
    console.error("Erreur: ", err.message);
    res.status(500).send({ message: "Erreur serveur "});
     
};