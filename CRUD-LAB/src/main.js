import { createTask, readAllTasks } from "./services/api.js";
import { operationFinished } from "./utils/utils.js"

//CREATE
async function addTask(titleTask) {
    try {
        const newTask = createTask(titleTask)
        console.log(newTask)
    } catch (error) {
        console.log(error.message)
    } finally {
        operationFinished()
    }
}
//READ
async function showAllTasks() {
    try {
        const tasks = await readAllTasks()
        console.log(tasks)

    } catch (error) {
        console.log(error.message)

    } finally {
        operationFinished()
    }
}
