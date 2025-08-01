const express = require ('express');
const app = express();
const hander = require('./middlwares/hander');
const routes = require('./routes/routesNotes');
const loggers = require('./middlwares/loggers');

app.use(express.json());
app.use(express.urlencoded({extended:false}));
app.use(loggers);

app.use('/Notes', routes);

app.use(hander);
module.exports = app;