const express = require('express');
const app = express();
require('dotenv').config();
const main = require('./config/db'); 
const redisClient =require('./config/redis');
const cookieParser = require('cookie-parser');
const authRouter = require('./router/userauth');
const problemRouter= require('./router/complaintRouter');
const superadminrouter = require("./router/superadminRouter");



app.use(express.json());
app.use(cookieParser());

app.use('/user/auth',authRouter);
app.use('/complaintproblem',problemRouter);
app.use("/superadmin", superadminrouter);


const InitializeConnection = async()=>{
    try{  
       await Promise.all([
        main(),
        redisClient.connect()
       ])
       console.log(" MongoDB & Redis connected successfully");


       app.listen(process.env.PORT,()=>{
        console.log("The server listening on the port number: "+process.env.PORT)
        })


    }
    catch(err){
        console.log("Error occurred: "+err)
    }
}
InitializeConnection();

// main()
// .then(async()=>{
//     app.listen(process.env.PORT,()=>{
//         console.log("The server listening on the port number: "+process.env.PORT)
//     })
// })
// .catch(err => console.log("Error occurred: "+err))