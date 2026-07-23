const express = require("express");
const superadminrouter = express.Router();

const authMiddleware = require("../middileware/authMiddleware");
const checkRole = require("../middileware/checkRole");

const {createAdmin,assignAdmin} = require("../controllers/superadminController");

superadminrouter.post("/create-admin",authMiddleware,checkRole(["superadmin"]),createAdmin);

superadminrouter.patch("/assign-admin/:adminId",authMiddleware,checkRole(["superadmin"]),assignAdmin);

module.exports = superadminrouter;
