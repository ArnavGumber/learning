// Initializing Express App
const express = require('express');
const app = express();
app.use(express.json());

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
app.post('/add-task', (req, res) => {
    let task = req.body.task;
    if (task.length == 0) {
        return res.status(400).send('Invalid Data');
    }
    console.log(task)
    if (tasks[tasks.length-1] != task) {
        tasks.push(task);
    }
    res.json({
        status: 'Task added',
        tasks: tasks
    })
})

// Route to remove a specific task
app.delete('/remove-task/:slug', (req, res) => {
    let num = parseInt(req.params.slug);
    let removed = tasks.splice(num-1, 1);
    res.json({
        removed_task: removed,
        tasks: tasks
    })
})

app.listen(3000, () => {
    console.log('server active on 3000 port')
})