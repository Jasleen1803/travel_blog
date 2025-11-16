import express from "express";
import Comment from "../models/comment.js";

const router = express.Router();

// GET all comments
router.get("/", (req, res) => {
  Comment.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// GET comments by post ID
router.get("/post/:postId", (req, res) => {
  const postId = req.params.postId;
  Comment.getByPostId(postId, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST add new comment
router.post("/", (req, res) => {
  const { post_id, user_name, comment_text } = req.body;
  Comment.create(post_id, user_name, comment_text, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Comment added!", commentId: result.insertId });
  });
});

// DELETE a comment
router.delete("/:id", (req, res) => {
  const id = req.params.id;
  Comment.delete(id, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "Comment deleted!" });
  });
});

export default router;
