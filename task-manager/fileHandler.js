// fileHandler.js

const fs = require("fs");

function saveTasks(filePath, tasks){
    fs.writeFileSync(filePath , JSON.stringify(tasks));
}

function loadTasks(filePath) {
    if (!fs.existsSync(filePath)){
        return [];
    } 
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
}

module.exports = {saveTasks, loadTasks};