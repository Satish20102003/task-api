const express = require("express");

const app = express();

const PORT = 3000;

// Middleware

app.use(express.json());

// Task Array

let tasks = [

    {
        id: 1,
        title: "Complete Assignment"
    },

    {
        id: 2,
        title: "Practice Node.js"
    }

];

// Home Route

app.get("/", (req, res) => {

    res.send("Welcome to Task Manager API");
});


// READ - Get All Tasks

app.get("/tasks", (req, res) => {

    res.json(tasks);
});


// CREATE - Add Task

app.post("/tasks", (req, res) => {

    const newTask = {

        id: tasks.length + 1,

        title: req.body.title
    };

    tasks.push(newTask);

    res.status(201).json(newTask);
});


// UPDATE - Edit Task

app.put("/tasks/:id", (req, res) => {

    const task = tasks.find(
        (t) => t.id == req.params.id
    );

    if (task) {

        task.title = req.body.title;

        res.json(task);
    }

    else {

        res.status(404).send("Task Not Found");
    }
});


// DELETE - Remove Task

app.delete("/tasks/:id", (req, res) => {

    const taskIndex = tasks.findIndex(
        (t) => t.id == req.params.id
    );

    if (taskIndex !== -1) {

        const deletedTask =
            tasks.splice(taskIndex, 1);

        res.json(deletedTask);
    }

    else {

        res.status(404).send("Task Not Found");
    }
});


// Start Server

app.listen(PORT, () => {

    console.log(
        `Server running on http://localhost:${PORT}`
    );

});