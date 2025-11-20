import express from "express";
import { requireAuth } from "../middleware/auth.js";
import QuizResult from "../models/QuizResult.js";
import User from "../models/User.js";

const router = express.Router();

// Simple scoring table
const SCORE = { Never:0, No:0, Very:0, Rarely:1, Somewhat:1, Neutral:1, Sometimes:2, Once:2, Often:3, "Multiple times":3, "Not supportive":3, Always:4 };

router.post("/", requireAuth, async (req, res) => {
  const answers = req.body?.answers || {};
  const ids = [1,2,3,4,5];
  if (!ids.every((id) => answers[id])) {
    return res.status(400).json({ message: "Answer all questions" });
  }

  const score = ids.reduce((s, id) => s + (SCORE[answers[id]] ?? 0), 0);
  let status = "Low";
  if (score >= 11) status = "High";
  else if (score >= 6) status = "Moderate";

  // Save result
  await QuizResult.create({ user: req.user.id, score, status, answers });
  // Update user snapshot
  await User.findByIdAndUpdate(req.user.id, { addictionStatus: status });

  res.json({ result: { status, score } });
});

export default router;
