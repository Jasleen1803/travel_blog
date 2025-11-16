import express from "express";
import Post from "../models/post.js";

const router = express.Router();

// Get all posts
router.get("/", (req, res) => {
  Post.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// Create a new post
router.post("/", (req, res) => {
  const { user_id, title, content, image_url } = req.body;
  Post.create(user_id, title, content, image_url, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Post created!", postId: result.insertId });
  });
});

export default router;
