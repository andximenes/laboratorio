import { validateString } from "../utils/utils.js"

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

//READ
export async function readAllTasks() {
    const response = await fetch(API_URL)

    if(!response.ok) {
        throw new Error("Erro while triyng to read the tasks")
    }
    
    return response.json()
}