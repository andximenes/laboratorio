import { 
    createTask, 
    readTaskById, 
    readAllTasks, 
    updateTask, 
    deleteTask,
    searchingTasks
} from "./services/api.js";

import { operationFinishedMessage, errorMessage } from "./utils/utils.js"

const taskList = document.getElementById("taskList")
const taskform = document.getElementById("taskform")
const taskInput = document.getElementById("task-input")
const addtaskBtn = document.getElementById("addtaskBtn")
const searchInput = document.getElementById("searchInput")
const searchBtn = document.getElementById("searchBtn")

searchInput.oninput = () => {
    console.log(searchInput.value)
}

searchBtn.onclick = () => {
    console.log("clicked")
}

taskform.addEventListener("submit", async (event) => {
    event.preventDefault()

    //Captura o valor do input
    const taskTitle = taskInput.value

    const success = await addTask(taskTitle)

    if(success) {
        await renderTasks()
        taskform.reset()
    }

    taskInput.focus()
    
})


//CRIA A ESTRUTURA DINAMICAMENTE DA TASK
function showCardTask(task) {
    const taskItem = document.createElement("li")
    const checkbox = document.createElement("input")
    const taskText = document.createElement("span")
    const editBtn = document.createElement("button")
    const deleteBtn = document.createElement("button")
    const deleteIcon = document.createElement("i");
    const editIcon = document.createElement("i")
    
    taskItem.classList.add("task-item")

    checkbox.classList.add("task-checkbox")
    checkbox.type = "checkbox"
    checkbox.checked = task.completed

    taskText.classList.add("task-text")
    taskText.textContent = task.title
    
    editBtn.classList.add("edit-task-btn")
    editBtn.type = "button"
    editIcon.classList.add("fa-solid", "fa-pen-to-square")

    deleteBtn.classList.add("delete-task-btn")
    deleteBtn.type = "button"
    deleteIcon.classList.add("fa-regular", "fa-trash-can");

    //APPENDS
    editBtn.append(editIcon)

    deleteBtn.append(deleteIcon)

    taskItem.append(
        checkbox,
        taskText,
        editBtn,
        deleteBtn
    )

   return taskItem
}

//RENDERIZA O CARD
async function renderTasks() {
    const tasks = await showAllTasks()

    taskList.replaceChildren()

    tasks.forEach((task) => {
        const card = showCardTask(task)
        taskList.append(card)
    });
}

//MOSTAS AS TAKS NA TELA
renderTasks()

//CREATE
async function addTask(titleTask) {
    try {
        const task = await createTask(titleTask)
        console.log("Add task:", task)

        return true

    } catch (error) {
        errorMessage(error)

        return false
    } finally {
        operationFinishedMessage()
    }
}

//READ A TASK
async function showTask(id) {
    try {
        const task = await readTaskById(id)
        console.log(task)

        return task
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
        console.log("All tasks function", tasks)
        return tasks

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
        errorMessage(error)
    } finally {
        operationFinishedMessage()
    }
}
