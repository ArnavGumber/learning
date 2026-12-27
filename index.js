// Initializing Express App
const express = require('express');
const app = express();

// Creating Empty Array of Tasks
let tasks = [];

// Homepage Route
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/pages/index.html');
})

// Route to get tasks list
app.get('/tasks', (req, res) => {
    res.json({
        tasks: tasks
    })
})

// Route to add tasks
app.get('/add-task/:slug', (req, res) => {
    let task = req.params.slug;
    if (tasks[tasks.length-1] != task) {
        tasks.push(task);
    }
    res.json({
        tasks: tasks
    })
})

// Route to remove a specific task
app.get('/remove-task/:slug', (req, res) => {
    let num = parseInt(req.params.slug);
    tasks.splice(num-1, 1);
    res.json({
        tasks: tasks
    })
})

app.listen(3000, () => {
    console.log('server active on 3000 port')
})