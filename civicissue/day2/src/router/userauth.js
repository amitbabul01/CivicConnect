const express = require('express');
const authRouter = express.Router();
const {register,login,logout} = require('../controllers/userAuthenticate');
const authMiddleware = require('../middileware/authMiddleware');


authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',authMiddleware,logout);


module.exports=authRouter;