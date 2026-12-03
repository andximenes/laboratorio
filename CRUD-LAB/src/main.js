import { 
    createTask, 
    readTaskById, 
    readAllTasks, 
    updateTask, 
    deleteTask,
    searchingTasks
} from "./services/api.js";

import { operationFinishedMessage, errorMessage, validateString } from "./utils/utils.js"

//CREATE
async function addTask(titleTask) {
    try {
        const task = await createTask(titleTask)
        console.log(task)
    } catch (error) {
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}

//READ A TASK
async function showTask(id) {
    try {
        const task = await readTaskById(id)
        console.log(task)

    } catch (error) {
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}

//READ ALL TASKS
async function showAllTasks() {
    try {
        const tasks = await readAllTasks()
        console.log(tasks)
    } catch (error) {
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}

//UPDATE
async function editTask(id, title, completed) {
    try{
        const task = await updateTask(id, title, completed)
        console.log("Tasks updated: ", task)
    } catch (error) {
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}

//DELETE
async function removeTask(id) {
    try {
        const task = await deleteTask(id)
        console.log(task)
    } catch (error) {
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}


//SEARCH
async function search(value) {
    try {
        const task = await searchingTasks(value)
        console.log(task)
    } catch (error) {
        errorMessage()
    } finally {
        operationFinishedMessage()
    }
}
