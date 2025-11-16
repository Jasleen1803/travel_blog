import { getAllPosts, addPost } from "../models/post.js";

export const fetchPosts = (req, res) => {
  getAllPosts((err, results) => {
    if (err) return res.status(500).json({ error: err });
    res.json(results);
  });
};

export const createPost = (req, res) => {
  const { title, content, image } = req.body;
  addPost(title, content, image, (err, result) => {
    if (err) return res.status(500).json({ error: err });
    res.json({ message: "Post added successfully!" });
  });
};
