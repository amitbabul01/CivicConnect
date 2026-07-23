const mongoose = require('mongoose');

async function main(){
    try{
        await mongoose.connect(process.env.MDB_CONNECT);
        console.log("Connected to MongoDB successfully")
    }
    catch(err){
        console.error("Database connection failed:", err);
        process.exit(1);
    }
}
module.exports = main;