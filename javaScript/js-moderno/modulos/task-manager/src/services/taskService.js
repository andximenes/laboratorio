import { validString, isBoolean } from "../utils/validators.js"

const API_URL = "http://localhost:3000/tasks"

// CREATE — Cadastrar tarefa
export async function createTask(taskTitle) {
  const formattedTitle = validString(taskTitle)

  const newTask = {
    title: formattedTitle,
    completed: false
  }

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(newTask)
  })

  if (!response.ok) {
    throw new Error(`Error trying to create task. Status: ${response.status}`)
  }

  return response.json()
}


// READ — Buscar todas as tarefas
export async function readTasks() {
  const response = await fetch(API_URL)

  if (!response.ok) {
    throw new Error(`Error trying to fetch tasks. Status: ${response.status}`)
  }

  return response.json()
}


// READ — Buscar uma tarefa pelo ID
export async function getTaskById(id) {
  const idValid = validString(id)

  const response = await fetch(`${API_URL}/${encodeURIComponent(idValid)}`)

  if (!response.ok) {
    throw new Error(`Error trying to find task. Status: ${response.status}`)
  }

  return response.json()
}


// UPDATE — Atualizar tarefa
export async function updateTask(id, newTitle, completed) {
  const idValid = validString(id)
  const title = validString(newTitle)
  const status = isBoolean(completed)

  const updated = {
    title: title,
    completed: status
  }

  const response = await fetch(`${API_URL}/${encodeURIComponent(idValid)}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(updated)
  })

  if (!response.ok) {
    throw new Error(`Error trying to update task. Status: ${response.status}`)
  }

  return response.json()
}


// DELETE — Excluir tarefa
export async function deleteTask(id) {
  const idValid = validString(id)

  const task = await getTaskById(idValid)

  if (task.completed !== true) {
    throw new Error("The task must be completed before deletion")
  }

  const response = await fetch(`${API_URL}/${encodeURIComponent(idValid)}`, {
    method: "DELETE"
  })

  if (!response.ok) {
    throw new Error(`Error trying to delete task. Status: ${response.status}`)
  }

  return task
}


// SEARCH — Pesquisar tarefas pelo título
export async function searchingTask(taskTitle) {
  const formattedTitle = validString(taskTitle)
  const searchTerm = formattedTitle.toLowerCase()

  const tasks = await readTasks()

  return tasks
    .filter((task) => {
      return typeof task.title === "string" &&
        task.title.toLowerCase().includes(searchTerm)
    })
    .map((task) => {
      return {
        id: task.id,
        title: task.title,
        completed: task.completed
      }
    })
}