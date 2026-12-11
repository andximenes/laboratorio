import { validateString, validateBoolean } from "./utils/validations.js";
import { createTask, readAllTasks, readOneTask, updateTask, deleteTask, searchingTasks } from "./api.js";

const testValues = [
    "Estudar javascript",
    " Estudar react ",
    "",
    " ",
    123,
    null,
    undefined,
    true,
    []
]

// string
// testValues.forEach((value) => {
//     try {
//         const result = validateString(value)
//         console.log(result)
//     } catch (error) {
//         console.log(error.message)
//     }
// })

//boolean
// testValues.forEach((item) => {
//     try {
//         const value = validateBoolean(item)
//         console.log(value)
//     } catch (error) {
//         console.log(error.message)
//     }
// })


//create a new task
async function createNewTask(title) {
    try {
        const task = await createTask(title)
        console.log(task)

    } catch (error) {
        console.log(error.message)
    }
}

//read all tasks 
async function showAllTasks() {
    try {
        const tasks = await readAllTasks()
        console.log(tasks)

    } catch (error) {
        console.log(error.message)
    }
}

//read one task
async function getTask(id) {
    try {
        const task = await readOneTask(id)
        console.log(task)

    } catch (error) {
        console.log(error.message)
    }
}

//update
async function update(idValue, title, status) {
    try {
        const task = await updateTask(idValue, title, status)
        console.log(task)
    } catch (error) {
        console.log(error.message)
    }
}

//delete
async function removeTask(id) {
    try {
        const task = await deleteTask(id)
        console.log(task)

    } catch (error) {
        console.log(error.message)
    }
}

//search tasks
async function searchTasks(item) {
    try {
        const task = await searchingTasks(item)
        console.log(task)

    } catch (error) {
        console.log(error.message)
    }
}

// update("1", "New title", true)

// readOneTask("1")

// removeTask("1")

// showAllTasks()