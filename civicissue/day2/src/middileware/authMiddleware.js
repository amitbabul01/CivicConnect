const jwt = require("jsonwebtoken");
const User = require("../models/user");
const redisClient = require("../config/redis");

const authMiddleware = async (req, res, next) => {
  try {
    const { token } = req.cookies;

    if (!token) {
      throw new Error("Authentication required");
    }

    // 🔴 Check blocklist FIRST
    const isBlocked = await redisClient.exists(`token:${token}`);
    if (isBlocked) {
      throw new Error("Session expired");
    }

    // 🔐 Verify token
    const payload = jwt.verify(token, process.env.JWT_KEY);
    const { _id } = payload;

    const user = await User.findById(_id);
    if (!user) {
      throw new Error("User not found");
    }

    req.user = user; // 👈 IMPORTANT
    next();
  } catch (err) {
    res.status(401).send("Error: " + err.message);
  }
};

module.exports = authMiddleware;
