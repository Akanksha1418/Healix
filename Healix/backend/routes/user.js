import express from "express";
import { requireAuth } from "../middleware/auth.js";
import User from "../models/User.js";
import QuizResult from "../models/QuizResult.js";

const router = express.Router();

router.get("/me", requireAuth, async (req, res) => {
  const u = await User.findById(req.user.id).select("name email role addictionStatus progress createdAt");
  const latestQuiz = await QuizResult.findOne({ user: req.user.id }).sort({ createdAt: -1 }).select("status score createdAt");
  res.json({ user: { id: u._id, name: u.name, email: u.email, role: u.role, addictionStatus: u.addictionStatus, progress: u.progress, createdAt: u.createdAt, latestQuiz } });
});

router.post("/update-progress", requireAuth, async (req, res) => {
  const value = Math.max(0, Math.min(100, Number(req.body?.value ?? 0)));
  await User.findByIdAndUpdate(req.user.id, { progress: value });
  res.json({ ok: true });
});

export default router;
