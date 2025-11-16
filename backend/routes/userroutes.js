import express from "express";
import User from "../models/user.js";

const router = express.Router();

// GET all users
router.get("/", (req, res) => {
  User.getAll((err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// POST create user
router.post("/", (req, res) => {
  const { name, email, password } = req.body;
  User.create(name, email, password, (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: "User added!", userId: result.insertId });
  });
});

export default router;
