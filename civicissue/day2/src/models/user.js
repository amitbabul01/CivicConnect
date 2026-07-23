const mongoose = require('mongoose');

const {Schema} = mongoose;

const userSchema = new Schema({
  firstName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 20
  },

  lastName: {
    type: String,
    required: true,
    minLength: 3,
    maxLength: 20
  },

  emailId: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    immutable: true
  },

  mobileNumber: {
  type: String,
  trim: true, // Recommended for clean data
  index: {
    unique: true,
    partialFilterExpression: { mobileNumber: { $type: "string" } }
  },
  // Remove default: null
  match: [/^[6-9]\d{9}$/, "Invalid mobile number"]
},

  age: {
    type: Number,
    min: 18,
    max: 65,
    
  },

  role: {
    type: String,
    enum: ["user", "admin", "superadmin"],
    default: "user"
  },

  // 👇 USER SELECTS THIS
  userLocation: {
    state: String,
    city: String,
    area: String
  },

  // 👇 USER SELECTS MULTIPLE
  interestedCategories: {
    type: [String],
    enum: ["road", "water", "garbage", "electricity", "streetlight"],
    default: []
  },

  // 👇 ADMIN ONLY (leave empty for users)
  adminAssignment: {
    state: String,
    city: String,
    categories: [String]
  },

  status: {
    type: String,
    enum: ["active", "inactive"],
    default: "active"
  },

  password: {
    type: String,
    required: true
  }

}, { timestamps: true });


const User = mongoose.model("user",userSchema);
module.exports = User;

