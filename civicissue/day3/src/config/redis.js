const { createClient } = require('redis');

const redisClient = createClient({
    username: 'default',
    password: process.env.REDISPASSWORD,
    socket: {
        host: 'redis-10467.crce206.ap-south-1-1.ec2.cloud.redislabs.com',
        port: 10467
    }
});

module.exports =redisClient;
