// 1. DNS FIX: Must be at the very top to resolve MongoDB SRV records
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']); 

// 2. Load Environment Variables immediately
require("dotenv").config();

const express = require('express');
const cors = require('cors');
const cookieParser = require('cookie-parser');

// Import your existing configurations and routers

const main = require('./config/db');
const redisClient = require('./config/redis');
const authRouter = require('./router/userauth');
const problemRouter = require('./router/complaintRouter');
const superadminrouter = require("./router/superadminRouter");
const app = express();

// Middleware
app.use(cors({ 
    origin: process.env.CLIENT_URL || 'http://localhost:5173', 
    credentials: true 
}));

app.use(express.json());
app.use(cookieParser());

// Routes
app.use('/user/auth', authRouter);
app.use('/complaintproblem', problemRouter);
app.use("/superadmin", superadminrouter);

// 3. Optimized Connection Logic
const InitializeConnection = async () => {
    try {
        console.log("⏳ Connecting to databases...");
        
        // Wait for both DBs to be ready before starting the server
        await Promise.all([
            main(), 
            redisClient.connect()
        ]);
        
        console.log("✅ MongoDB & Redis connected successfully");

        const PORT = process.env.PORT || 8080;
        app.listen(PORT, () => {
            console.log(`🚀 Server listening on port: ${PORT}`);
        });
    } catch (err) {
        console.error("❌ Critical Startup Error:", err.message);
        process.exit(1); // Stop process if essential services aren't reachable
    }
};

InitializeConnection();

// 4. Graceful Shutdown (Optional but Recommended)
process.on('SIGINT', async () => {
    try {
        await redisClient.disconnect();
        console.log("Redis disconnected. Exiting...");
        process.exit(0);
    } catch (err) {
        process.exit(1);
    }
});
