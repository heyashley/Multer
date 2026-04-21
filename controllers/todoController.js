const { v4: uuidv4 } = require("uuid");
const { getTodos, addTodo, deleteTodo } = require("../models/todoModel");

exports.getAllTodos = (req, res) => {
  res.json(getTodos());
};

exports.createTodo = (req, res) => {
  const { title } = req.body;

  const newTodo = {
    id: uuidv4(),
    title,
    file: req.file ? req.file.filename : null
  };

  addTodo(newTodo);
  res.status(201).json(newTodo);
};

exports.removeTodo = (req, res) => {
  deleteTodo(req.params.id);
  res.json({ message: "Todo deleted" });
};