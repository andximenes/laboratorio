import { validateBoolean, validateString } from "./utils/validations.js"

const API_URL = "http://localhost:3000/tasks"

//read one task
export async function readOneTask(id) {
    const value = validateString(id)
    const validateId = encodeURIComponent(value)

    const response = await fetch(`${API_URL}/${validateId}`)

    if(!response.ok) {
        throw new Error("error trying to fetch the task")
    }

    return response.json()
}

//read all
export async function readAllTasks() {
    const response = await fetch(API_URL)

    if(!response.ok) {
        throw new Error("Error while trying to read the tasks")
    }

    return response.json()
}

//create
export async function createTask(newTitle) {
    const title = validateString(newTitle)

    const newTask = {
        title: title,
        completed: false
    }

    const response = await fetch(API_URL, {
        method: "POST",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(newTask)
    })

    if(!response.ok) {
        throw new Error("Error while to create the task")
    }

    return response.json()

}

export async function updateTask(id, titleTask, completed) {
    const value = validateString(id)
    const validateId = encodeURIComponent(value)

    const title = validateString(titleTask)

    const statusTask = validateBoolean(completed)

    const newTask = {
        title: title,
        completed: statusTask
    }

    const response = await fetch(`${API_URL}/${validateId}`, {
        method: "PATCH",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(newTask)
    })

    if(!response.ok) {
        throw new Error("Erro while trying update the task")
    }

    return response.json()

}

//delete
export async function deleteTask(idValue) {
    const value = validateString(idValue)
    const validateId = encodeURIComponent(value)

    const task = await readOneTask(value)

     if (task.completed !== true) {
        throw new Error("The task must be completed before deletion")
    }

    const response = await fetch(`${API_URL}/${validateId}`, {
        method: "DELETE"
    })

    if(!response.ok) {
        throw new Error("Erro trying to delete the task")
    }

    return response.json()
}

//search tasks
export async function searchingTasks(value) {
    const search = validateString(value)
    const taskSearched = search.toLowerCase()

    const tasks = await readAllTasks()

    return tasks
    .filter((task) => {
        return typeof task.title === "string" && 
        task.title.toLowerCase().includes(taskSearched)
    })
    .map((task) => {
        return {
            id: task.id,
            title: task.title,
            completed: task.completed
        }
    })
}