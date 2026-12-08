const express = require("express");

const app = express();

app.use(express.json());

// Temporary tasks stored in memory
let tasks = [
    {
        id: 1,
        title: "Learn React",
        description: "Practice React components",
        completed: false
    },
    {
        id: 2,
        title: "Learn Express",
        description: "Practice Express routes",
        completed: false
    }
];

// HOME ROUTE
app.get("/", (req, res) => {
    res.send("Todo Manager API is running!");
});

// GET ALL TASKS
app.get("/tasks", (req, res) => {
    res.status(200).json(tasks);
});

// GET ONE TASK BY ID
app.get("/tasks/:id", (req, res) => {
    const id = parseInt(req.params.id);

    const task = tasks.find(task => task.id === id);

    if (!task) {
        return res.status(404).json({
            message: "Task not found"
        });
    }

    res.status(200).json(task);
});

// POST - CREATE A NEW TASK
app.post("/tasks", (req, res) => {
    const newTask = {
        id: tasks.length + 1,
        title: req.body.title,
        description: req.body.description,
        completed: false
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});

// START SERVER
const PORT = 3002;

app.listen(PORT, () => {
    console.log("Server is running on port " + PORT);
});