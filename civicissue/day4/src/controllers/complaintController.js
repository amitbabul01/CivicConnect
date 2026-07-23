const Complaint = require("../models/complaint");
const validateComplaint = require("../utils/complaintValidator");

const User = require("../models/user");

const createComplaint = async (req, res) => {
  try {
    // 1️⃣ validate request body
    validateComplaint(req.body);
    const {
      title,
      description,
      category,
      location,
      images,
      video
    } = req.body;

    // 2️⃣ create complaint
    const complaint = await Complaint.create({
      title,
      description,
      category,
      location,
      images: images || [],
      video: video || "",
      createdBy: req.user._id
    });

    res.status(201).json({
      message: "Complaint created successfully",
      complaint
    });
  } catch (err) {
    res.status(400).json({
      error: err.message
    });
  }
};
const getAllComplaintsForUser = async (req, res) => {
  try {
    const complaints = await Complaint.find()
      .populate("createdBy", "firstName lastName")
      .sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};


/* =================================================
   2️⃣ USER: Get only MY complaints
   ================================================= */
const getMyComplaints = async (req, res) => {
  try {
    const complaints = await Complaint.find({
      createdBy: req.user._id
    }).sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   3️⃣ USER: Update complaint (only if not solved)
   ================================================= */
const updateComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).send("Complaint not found");
    }

    if (complaint.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send("Not allowed");
    }

    if (complaint.status === "solved") {
      return res.status(400).send("Solved complaint cannot be edited");
    }

    Object.assign(complaint, req.body);
    await complaint.save();

    res.status(200).json({
      message: "Complaint updated",
      complaint
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   4️⃣ USER: Delete complaint (only if not solved)
   ================================================= */
const deleteComplaint = async (req, res) => {
  try {
    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).send("Complaint not found");
    }

    if (complaint.createdBy.toString() !== req.user._id.toString()) {
      return res.status(403).send("Not allowed");
    }

    if (complaint.status === "solved") {
      return res.status(400).send("Solved complaint cannot be deleted");
    }

    await complaint.deleteOne();

    res.status(200).send("Complaint deleted successfully");
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   5️⃣ ADMIN: Get ONLY assigned complaints
   ================================================= */
const getAssignedComplaintsForAdmin = async (req, res) => {
  try {
    const { state, city, categories } = req.user.adminAssignment;

    const complaints = await Complaint.find({
      "location.state": state,
      "location.city": city,
      category: { $in: categories }
    }).sort({ createdAt: -1 });

    res.status(200).json(complaints);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

/* =================================================
   6️⃣ ADMIN: Update complaint status
   ================================================= */
const updateComplaintStatus = async (req, res) => {
  try {
    const { status, adminRemark } = req.body;

    if (!["not_solved", "in_progress", "solved"].includes(status)) {
      return res.status(400).send("Invalid status");
    }

    const complaint = await Complaint.findById(req.params.id);

    if (!complaint) {
      return res.status(404).send("Complaint not found");
    }

    complaint.status = status;
    complaint.assignedAdmin = req.user._id;
    if (adminRemark) complaint.adminRemark = adminRemark;

    await complaint.save();

    res.status(200).json({
      message: "Status updated successfully",
      complaint
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getStats = async (req, res) => {
  try {

    const totalComplaints = await Complaint.countDocuments();

    const resolved = await Complaint.countDocuments({
      status: "solved"
    });

    const pending = await Complaint.countDocuments({
      status: "not_solved"
    });

    const inProgress = await Complaint.countDocuments({
      status: "in_progress"
    });

    res.status(200).json({
      totalComplaints,
      resolved,
      pending,
      inProgress
    });

  } catch (err) {
    res.status(500).json({
      error: err.message
    });
  }
};
module.exports = {createComplaint,getAllComplaintsForUser, getMyComplaints,updateComplaint,deleteComplaint,getAssignedComplaintsForAdmin,updateComplaintStatus,getStats};
