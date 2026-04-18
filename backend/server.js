const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

// Temporary storage
let tasks = [];

// Add task
app.post("/tasks", (req, res) => {
  const newTask = {
    id: Date.now(),
    title: req.body.title
  };
  tasks.push(newTask);
  res.send(newTask);
});

// Get tasks
app.get("/tasks", (req, res) => {
  res.send(tasks);
});

// Delete task
app.delete("/tasks/:id", (req, res) => {
  tasks = tasks.filter(t => t.id != req.params.id);
  res.send("Deleted");
});

// Test route
app.get("/", (req, res) => {
  res.send("Server Working ✅");
});

//app.listen(5000, () => console.log("Server running on port 5000"));
//app.listen(5000, "0.0.0.0", () => {
//  console.log("Server running on port 5000");
//});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log("Server running");
});