const express = require("express");
const router = express.Router();

const upload = require("../config/multerConfig");

let todos = [];

// GET
router.get("/", (req, res) => {
  res.json(todos);
});

// POST (WITH FILE)
router.post("/", upload.single("file"), (req, res) => {
  const newTodo = {
    id: Date.now().toString(),
    title: req.body.title,
    file: req.file ? req.file.filename : null
  };

  todos.push(newTodo);
  res.status(201).json(newTodo);
});

// DELETE
router.delete("/:id", (req, res) => {
  todos = todos.filter(t => t.id !== req.params.id);
  res.json({ message: "Deleted" });
});

module.exports = router;