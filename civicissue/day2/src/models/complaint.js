const mongoose = require("mongoose");
const { Schema } = mongoose;

const complaintSchema = new Schema(
  {
    title: {
      type: String,
      required: true,
      trim: true,
      maxLength: 100
    },

    description: {
      type: String,
      required: true,
      trim: true
    },

    images: {
      type: [String], // image URLs
      default: []
    },

    video: {
      type: String // video URL (optional)
    },

    category: {
      type: String,
      enum: ["road", "water", "garbage", "electricity", "streetlight"],
      required: true
    },

    location: {
      state: {
        type: String,
        required: true
      },
      city: {
        type: String,
        required: true
      },
      area: {
        type: String,
        required: true
      }
    },

    status: {
      type: String,
      enum: ["not_solved", "in_progress", "solved"],
      default: "not_solved"
    },

    createdBy: {
      type: Schema.Types.ObjectId,
      ref: "user",
      required: true
    },

    assignedAdmin: {
      type: Schema.Types.ObjectId,
      ref: "user",
      default: null
    },

    adminRemark: {
      type: String,
      default: ""
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("complaint", complaintSchema);
