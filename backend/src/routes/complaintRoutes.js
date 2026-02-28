import express from "express";
import {
  createComplaint,
  getMyComplaints,
  updateStatus,
  getAllComplaints,
} from "../controllers/complaintController.js";
import { verifyToken } from "../middleware/authMiddleware.js";
import { requireRole } from "../middleware/roleMiddleware.js";

const router = express.Router();

// User can create complaint
router.post("/", verifyToken, createComplaint);

// User can see their complaints
router.get("/my", verifyToken, getMyComplaints);

// Authority can see all complaints
router.get(
  "/all",
  verifyToken,
  requireRole("authority"),
  getAllComplaints
);

// Only authority can update status
router.put(
  "/:id/status",
  verifyToken,
  requireRole("authority"),
  updateStatus
);

export default router;