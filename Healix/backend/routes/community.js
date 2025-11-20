import express from "express";
import { requireAuth } from "../middleware/auth.js";
import CommunityPost from "../models/CommunityPost.js";

const router = express.Router();

/** List posts (newest first) */
router.get("/posts", requireAuth, async (_req, res) => {
  const posts = await CommunityPost.find().sort({ createdAt: -1 }).limit(100);
  res.json({ posts });
});

/** Create a post */
router.post("/posts", requireAuth, async (req, res) => {
  const { title, body, tags = [] } = req.body || {};
  if (!title || !body) return res.status(400).json({ message: "Title and body are required" });

  const post = await CommunityPost.create({
    user: req.user.id,
    userName: req.user.name,
    title,
    body,
    tags,
  });
  res.json({ ok: true, post });
});

/** Add a comment */
router.post("/posts/:id/comment", requireAuth, async (req, res) => {
  const { text } = req.body || {};
  if (!text) return res.status(400).json({ message: "Comment text is required" });

  const post = await CommunityPost.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  post.comments.push({ user: req.user.id, userName: req.user.name, text });
  await post.save();
  res.json({ ok: true, post });
});

/** Like / Unlike */
router.post("/posts/:id/like", requireAuth, async (req, res) => {
  const post = await CommunityPost.findById(req.params.id);
  if (!post) return res.status(404).json({ message: "Post not found" });

  const idx = post.likes.findIndex((u) => String(u) === req.user.id);
  if (idx === -1) post.likes.push(req.user.id);
  else post.likes.splice(idx, 1);

  await post.save();
  res.json({ ok: true, likes: post.likes.length, liked: idx === -1 });
});

export default router;
