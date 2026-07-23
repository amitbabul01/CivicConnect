const validate = require("../utils/validator");
const User = require('../models/user');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const redisClient = require('../config/redis');


const register= async (req,res)=>{

    try{

    validate(req.body);

    const{firstName,lastName,emailId,password} = req.body;

    const existingUser = await User.findOne({ emailId });
    if (existingUser) {
      return res.status(409).send("User already exists");
    }
    
    const hashedPassword = await bcrypt.hash(password, 10);
    

    
    const user = await User.create({
      firstName,
      emailId,
      password: hashedPassword,
      role: "user",
      status: "active"
    });

    //jwt token generate
    const token = jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
    res.cookie('token',token,{maxAge:60*60*1000 });
        const reply = {
        _id: user._id,
        firstName: user.firstName,
        emailId: user.emailId,
        role: user.role
        };

    res.status(201).json({
        user:reply,
        message:'User Registered Succesfully'
    })

    }
    catch(err){
        res.status(400).send("Error"+err);
    }

}

const login = async (req,res)=>{

    try{
        const{emailId,password}=req.body;

        if(!emailId){
            throw new Error("Invalid credential");
        }
        if(!password){
            throw new Error("Invalid credential");
        }
        
        


        const user = await User.findOne({emailId});
        if (!user) {
        throw new Error("Invalid credentials");
        }

        const match = await bcrypt.compare(password,user.password);


        if(!match){
            throw new Error("Invalid credential");
        }
        const reply = {
        _id: user._id,
        firstName: user.firstName,
        emailId: user.emailId,
        role: user.role
        };

        //jwt token generate
        const token = jwt.sign({_id:user._id,emailId:emailId,role:user.role},process.env.JWT_KEY,{expiresIn: 60*60});
        res.cookie('token',token,{maxAge:60*60*1000 });
        res.status(201).json({
            user:reply,
            message:`Logged in as ${user.role.toUpperCase()}`
        })
        
    }
    catch(err){
        res.status(401).send('Error: '+err)
    }
}

const logout = async(req,res)=>{

    try{

        //validate the token
        //Token add kar dunga redis ke blockeList me

        //Cookiess ko clear karde
        const {token}=req.cookies;
        const payload=jwt.decode(token);
        
            await redisClient.set(`token:${token}`,"Blocked");
                // await redisClient.expire(`token:${token}`,1800)
            await redisClient.expireAt(`token:${token}`,payload.exp)
        
                
            res.clearCookie("token");

            res.status(200).json({
            message: "Logged Out Successfully"
            });
        
    }
    catch(err){
        res.status(503).send("Error: "+err);
    }
}


module.exports = {register,login,logout};