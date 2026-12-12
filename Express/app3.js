const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.post("/user", (req, res) => {
  const { userId, userName } = req.body;
  //   const userName = req.body.name;
  res.send(`User ID: ${userId}, Name: ${userName}`);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
