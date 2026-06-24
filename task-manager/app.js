// apps.js

const taskManager = require("./taskManager");
const fileHandler = require("./fileHandler");
const path = require("path");

const filePath = path.join(__dirname, 'tasks.json');

let tasks = fileHandler.loadTasks(filePath);

taskManager.addTask(tasks, "Eat cake");
taskManager.addTask(tasks, "Clean up after party");

taskManager.listTasks(tasks);

fileHandler.saveTasks(filePath, tasks);