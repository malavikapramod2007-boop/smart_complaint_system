import express from "express";
import {
  createNotice,
  getNotices,
} from "../controllers/noticeController.js";
import { verifyToken } from "../middleware/authMiddleware.js";

const router = express.Router();

router.post("/", verifyToken, createNotice);
router.get("/", getNotices);

export default router;