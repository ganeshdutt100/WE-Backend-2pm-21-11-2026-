const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.static("public"));

let todos = [
  { id: 1, task: "Express" },
  { id: 2, task: "HTML" },
];

app.get("/api/todos", (req, res) => {
  res.json(todos);
});

app.post("/api/todos", (req, res) => {
  const newTodos = {
    id: Date.now(),
    task: req.body.task,
  };
  todos.push(newTodos);
  res.json(newTodos);
});
app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
