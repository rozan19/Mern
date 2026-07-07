const exoress = require('express');
const app = express();

//logger middleware
const myLogger = function (req, res, next){
    console.log('LOGGED');
    next();
};

//