import { validateString, validateBoolean } from "../utils/utils.js"

const API_URL = "http://localhost:3000/tasks"

//CREATE
export async function createTask(titleTask) {
    //title validations
    const title = validateString(titleTask)
    
    //create a object task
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
    
    if (!response.ok) {
        throw new Error(`Error trying to create task. Status: ${response.status}`)
    }

    return response.json()
    
}

//READ A TASK
export async function readTaskById(id) {
    //VALIDATION
    const formattedId = validateString(id)
    const verifiediD = encodeURIComponent(formattedId)

    const response = await fetch(`${API_URL}/${verifiediD}`)

    if (!response.ok) {
        throw new Error(`Error trying to gat the task. Status: ${response.status}`)
    }

    return response.json()
}

//READ ALL TASKS
export async function readAllTasks() {
    const response = await fetch(API_URL)

    if (!response.ok) {
        throw new Error(`Error trying to get the tasks. Status: ${response.status}`)
    }
    
    return response.json()
}

//UPDATE
export async function updateTask(id, title, completed) {
    //VALIDATE VALUES
    const formattedId = validateString(id)
    const verifiediD = encodeURIComponent(formattedId)

    const formattedTitle = validateString(title)
    const booleanValue = validateBoolean(completed)

    const taskUpdated = {
        title: formattedTitle,
        completed: booleanValue
    }

    const response = await fetch(`${API_URL}/${verifiediD}`, {
        method: "PATCH",
        headers: {
            "Content-type": "application/json"
        },
        body: JSON.stringify(taskUpdated)
    })

    if (!response.ok) {
        throw new Error(`Error trying to update the task. Status: ${response.status}`)
    }

    return response.json()

}

//DELETE
export async function deleteTask(id) {
    const formattedId = validateString(id)
    const verifiediD = encodeURIComponent(formattedId)

    //DELETE TASK IF EQUAL TRUE
    const task = await readTaskById(id) 
    if (task.completed !== true) {
        throw new Error("The task must be completed before deletion")
    }

    const response = await fetch(`${API_URL}/${verifiediD}`, {
        method: "DELETE"
    })

    if(!response.ok) {
        throw new Error("Error while trying to delete the task")
    }

    return response.json()
}

//PESQUISA
export async function searchingTasks(value) {
    const searchValue = validateString(value)
    const formattedValue = searchValue.toLowerCase()

    const tasks = await readAllTasks()

    return tasks
    .filter((task) => {
        return typeof task.title === "string" && 
        task.title.toLowerCase().includes(formattedValue)
    })
    .map((task) => {
        return {
            id: task.id,
            title: task.title,
            completed: task.completed
        }
    })

}

