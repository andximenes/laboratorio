import { readTasks, createTask, updateTask, deleteTask, searchingTask} from "./services/taskService.js"

async function showTasks() {
    try{
        const tasks = await readTasks()
        console.log(tasks)

    } catch (error) {
        console.log(error.message)

    }finally {
        console.log("operation finished")
    }
}

async function addTask(taskTitle) {
    try {
        const add = await createTask(taskTitle)
        console.log("task added:", add)

    } catch (error) {
        console.log(error.message)
    } finally {
        console.log("operation finished")
    }
}

async function editTask(id, title, status) {
    try {
        const task = await updateTask(id, title, status)
        console.log("Task edited: ", task)

    } catch (error) {
        console.log(error.message)
    } finally {
        console.log("operation finished")
    }
}

async function removeTask(id, status) {
    try {
        const removed = await deleteTask(id, status)
        console.log("Task deleted", removed)

    } catch (error) {
        throw new Error(error.message)
    } finally {
        console.log("operation finished")
    }
}


async function search(title) {
    try{
        const searchTerm = await searchingTask(title)
        console.log(searchTerm)

    } catch (error) {
        throw new Error(error.message)
    } finally {
        console.log("Operation finished")
    }
}
