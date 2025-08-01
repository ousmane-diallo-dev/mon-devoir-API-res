require('dotenv').config();
const connexions = require('./backend/config/db');
const app = require('./backend/app');

const PORT = process.env.PORT || 5000;

connexions();

app.listen(PORT, () => console.log(`Le serveur est lancé sur http://localhost:${PORT}`));

