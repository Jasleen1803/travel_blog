import db from "../database/db.js"; // adjust path if needed

const Post = {
  // ✅ Get all posts
  getAll: (callback) => {
    const sql = "SELECT * FROM posts";
    db.query(sql, callback);
  },

  // ✅ Get all posts by a specific user
  getByUserId: (userId, callback) => {
    const sql = "SELECT * FROM posts WHERE user_id = ?";
    db.query(sql, [userId], callback);
  },

  // ✅ Get a single post by ID
  getById: (id, callback) => {
    const sql = "SELECT * FROM posts WHERE id = ?";
    db.query(sql, [id], callback);
  },

  // ✅ Create a new post
  create: (userId, title, content, image, callback) => {
    const sql =
      "INSERT INTO posts (user_id, title, content, image_url) VALUES (?, ?, ?, ?)";
    db.query(sql, [userId, title, content, image], callback);
  },

  // ✅ Delete a post
  delete: (id, callback) => {
    const sql = "DELETE FROM posts WHERE id = ?";
    db.query(sql, [id], callback);
  },
};

export default Post;
