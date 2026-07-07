const express = require('express');
const app = express();

//logger middleware
const myLogger = function (req, res, next){
    console.log('LOGGED');
    next();
};

//Tells our app to use our middleware
app.use(myLogger)

app.get('/', (req, res) => {
    res.send('Helo world');
});
app.listen(3001);