const express = require("express");
const app = express();
const PORT = 3000;
const path = require("path");

app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.get("/about", (req, res) => {
  console.log(req.url);
  res.send("about");
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
