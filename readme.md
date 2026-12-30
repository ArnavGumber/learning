# Simple Express App

A small Express app that stores a list of tasks in memory.

## Start the app

1. Make sure [Node.js](https://nodejs.org/) is installed.
2. Open a terminal in the project folder.
3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the server:

   ```bash
   node index.js
   ```

The server runs at `http://localhost:3000`. Tasks reset whenever the server restarts.

## Using Postman

### View the homepage

- Method: `GET`
- URL: `http://localhost:3000/`

### Get all tasks

- Method: `GET`
- URL: `http://localhost:3000/tasks`

### Add a task

- Method: `POST`
- URL: `http://localhost:3000/add-task`
- Header: `Content-Type: application/json`
- Body: select **raw** and **JSON**, then enter:

  ```json
  {
    "task": "Learn Express"
  }
  ```

### Remove a task

- Method: `DELETE`
- URL: `http://localhost:3000/remove-task/:slug`
- Replace `:slug` with the task's 1-based position.

Example: `http://localhost:3000/remove-task/1` removes the first task.
