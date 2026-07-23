const express = require("express");
const problemRouter = express.Router();

const authMiddleware = require("../middileware/authMiddleware");
const checkRole = require("../middileware/checkRole");

const {
  createComplaint,
  getAllComplaintsForUser,
  getMyComplaints,
  updateComplaint,
  deleteComplaint,
  getAssignedComplaintsForAdmin,
  updateComplaintStatus,
  getStats
} = require("../controllers/complaintController");



// create complaint
problemRouter.post("/create",authMiddleware,checkRole(["user"]),createComplaint);


// user sees ALL complaints (location filter optional)
problemRouter.get("/all",getAllComplaintsForUser);

// get logged-in user's complaints
problemRouter.get("/my",authMiddleware,checkRole(["user"]),getMyComplaints);

// edit complaint (only owner & not solved)
problemRouter.put("/:id",authMiddleware,checkRole(["user"]),updateComplaint);

// delete complaint (only owner & not solved)
problemRouter.delete("/:id",authMiddleware,checkRole(["user"]),deleteComplaint);




/* ================= ADMIN ROUTES ================= */


// admin sees ONLY assigned complaints
problemRouter.get("/admin/assigned",authMiddleware,checkRole(["admin"]),getAssignedComplaintsForAdmin );


// admin updates complaint status
problemRouter.patch("/admin/:id/status",authMiddleware,checkRole(["admin"]),updateComplaintStatus);

problemRouter.get("/stats", getStats);

module.exports = problemRouter;
