const express = require("express");
const app = express();
const PORT = 3000;

app.get("/user/:id/:name", (req, res) => {
  console.log(req.url);
  const userId = req.params.id;
  const userName = req.params.name;
  res.send(`User ID: ${userId}, Name: ${userName}`);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
