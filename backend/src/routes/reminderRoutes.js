import express from "express";
import { sendReminder } from "../controllers/reminderController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, sendReminder);

export default router;