require('dotenv').config();
const mongoose = require('mongoose');

async function connexions() {
    
    try {
        await mongoose.connect(process.env.MONGODB_URI, 
            { useNewUrlParser: true,
              useUnifiedTopology: true,
        });
        console.log("Connexion mongoDB");
    } catch (error) {
        console.error("Connexion echouer!", error.message);
    }
}
module.exports = connexions;