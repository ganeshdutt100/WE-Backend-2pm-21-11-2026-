const express = require("express");
const app = express();
const PORT = 3000;
app.use(express.json());
let students = [
  { name: "John", age: 20 },
  { name: "Jane", age: 22 },
  { name: "Jane", age: 26 },

  { name: "Bob", age: 25 },
];
app.get("/students", (req, res) => {
  const { name, age } = req.query;
  let filteredStudents = students;
  if (name) {
    filteredStudents = filteredStudents.filter(
      (student) => student.name === name,
    );
  }
  if (age) {
    filteredStudents = filteredStudents.filter(
      (student) => student.age === parseInt(age),
    );
  }
  res.json(filteredStudents);
});
app.get("/search", (req, res) => {
  console.log(req.query);
  const { item, brand } = req.query;
  res.send(`Search results for ${item} from ${brand} will be displayed here.`);
});

app.listen(PORT, () => {
  console.log(`http://localhost:${PORT}`);
});
