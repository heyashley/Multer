let todos = [];

const getTodos = () => todos;

const addTodo = (todo) => {
  todos.push(todo);
};

const deleteTodo = (id) => {
  todos = todos.filter(todo => todo.id !== id);
};

module.exports = { getTodos, addTodo, deleteTodo };