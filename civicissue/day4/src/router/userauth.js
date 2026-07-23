const express = require('express');
const authRouter = express.Router();
const {register,login,logout} = require('../controllers/userAuthenticate');
const authMiddleware = require('../middileware/authMiddleware');
const { getProfile } = require('../controllers/userProfile');

authRouter.post('/register',register);
authRouter.post('/login',login);
authRouter.post('/logout',authMiddleware,logout);
authRouter.get('/profile', authMiddleware, getProfile);
authRouter.get('/check',authMiddleware,(req,res)=>{
    const reply = {
    _id: req.user._id,
    firstName: req.user.firstName,
    emailId: req.user.emailId,
    role: req.user.role
    };

    res.status(200).json({
        message:"valid user",
        user:reply
    })
})

module.exports=authRouter;