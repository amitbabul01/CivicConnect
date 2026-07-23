 const User = require("../models/user");
const bcrypt = require("bcrypt");

const createAdmin = async (req, res) => {
  try {
    const { firstName, lastName, emailId, password } = req.body;

    if (!firstName || !lastName || !emailId || !password) {
      return res.status(400).send("All fields are required");
    }

    const existingAdmin = await User.findOne({ emailId });
    if (existingAdmin) {
      return res.status(409).send("Admin already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const admin = await User.create({
      firstName,
      lastName,
      emailId,
      password: hashedPassword,
      role: "admin",
      status: "active"
    });

    res.status(201).json({
      message: "Admin created successfully",
      adminId: admin._id
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};


const assignAdmin = async (req, res) => {
    try {
      const { adminId } = req.params;
      const { state, city, categories } = req.body;
  
      if (!state || !city || !categories || categories.length === 0) {
        return res.status(400).send("Assignment data missing");
      }
  
      const admin = await User.findById(adminId);
  
      if (!admin || admin.role !== "admin") {
        return res.status(404).send("Admin not found");
      }
  
      admin.adminAssignment = {
        state,
        city,
        categories
      };
  
      await admin.save();
  
      res.status(200).json({
        message: "Admin assigned successfully",
        admin
      });
    } catch (err) {
      res.status(500).json({ error: err.message });
    }
  };
  
  

module.exports = { createAdmin,assignAdmin };
