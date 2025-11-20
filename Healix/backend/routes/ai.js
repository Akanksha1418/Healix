import express from "express";
import { requireAuth } from "../middleware/auth.js";

let OpenAI = null;
try { ({ default: OpenAI } = await import("openai")); } catch {}

const router = express.Router();

const MOTIVATION = [
  "One day at a time. You’re doing great. 🌿",
  "Cravings pass. Your strength stays. 💪",
  "Progress, not perfection. Keep going. ✨",
  "Breathe in 4-7-8 and reset. You’ve got this. 🌱",
];

function demoReply(msg = "") {
  const t = (msg || "").toLowerCase();
  if (t.includes("craving") || t.includes("urge")) return "Cravings peak then fade in ~20 minutes. Drink water, walk 5 minutes, text a friend. Proud of you for speaking up. 🌿";
  if (t.includes("anx") || t.includes("stress")) return "Try 4-7-8 breathing: inhale 4s, hold 7s, exhale 8s (x3). Note one small win you can do today. 💚";
  if (t.includes("sleep")) return "No screens 60 mins before bed, warm shower, and fixed wake time. If thoughts race, write 3 worries then close the notebook. 😴";
  if (t.includes("relapse")) return "Slip ≠ failure. Identify the trigger, tell someone you trust, and plan one small win today (walk, hydrate). You’ve got this. 🛡️";
  if (t.includes("diet")) return "Aim for steady meals: protein + fiber + hydration. Simple plate: dal, chapati, salad, fruit. 🥗";
  if (t.includes("exercise") || t.includes("walk")) return "Move 30 mins today—brisk walk or light body-weight routine, 3x/week. Mood + sleep improve too. 💪";
  return `I’m here with you. What are you feeling right now, in one sentence? ${MOTIVATION[Math.floor(Math.random()*MOTIVATION.length)]}`;
}

router.post("/chat", requireAuth, async (req, res) => {
  try {
    const { message } = req.body;
    if (!message?.trim()) return res.status(400).json({ message: "Message is required" });

    if (!process.env.OPENAI_API_KEY || process.env.OPENAI_API_KEY === "demo") {
      return res.json({ reply: demoReply(message) });
    }
    if (!OpenAI) return res.status(500).json({ message: "OpenAI client not available" });

    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
    const resp = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are Healix AI Doctor—brief, kind, and practical for addiction recovery." },
        { role: "user", content: message },
      ],
      temperature: 0.7,
    });
    const reply = resp.choices?.[0]?.message?.content?.trim() || demoReply(message);
    res.json({ reply });
  } catch (err) {
    console.error("AI chat error:", err?.message || err);
    res.json({ reply: demoReply(req.body?.message) });
  }
});

export default router;
