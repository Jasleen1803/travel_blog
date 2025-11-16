import db from "../database/db.js"; // adjust path if needed

const Comment = {
  // ✅ Get all comments
  getAll: (callback) => {
    const sql = "SELECT * FROM comments";
    db.query(sql, callback);
  },

  // ✅ Get comments for a specific post
  getByPostId: (postId, callback) => {
    const sql = "SELECT * FROM comments WHERE post_id = ?";
    db.query(sql, [postId], callback);
  },

  // ✅ Add a new comment
  create: (postId, userName, commentText, callback) => {
    const sql =
      "INSERT INTO comments (post_id, user_name, comment_text) VALUES (?, ?, ?)";
    db.query(sql, [postId, userName, commentText], callback);
  },

  // ✅ Delete a comment by ID
  delete: (id, callback) => {
    const sql = "DELETE FROM comments WHERE id = ?";
    db.query(sql, [id], callback);
  },
};

export default Comment;
