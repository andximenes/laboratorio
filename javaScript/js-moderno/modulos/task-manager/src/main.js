import { readTasks, createTask, updateTask, deleteTask, searchingTask} from "./services/taskService.js"
import { createTaskCard } from "./ui/taskView.js"

const taskForm = document.getElementById("task-form")
const taskInput = document.getElementById("task-input")
const searchInput = document.getElementById("search-input")
const taskList = document.getElementById("task-list")
const totalCount = document.getElementById("total")
const pendingCount = document.getElementById("pending")
const completedCount = document.getElementById("completed")
const feedback = document.getElementById("feedback")


async function showTasks() {
    try{
        const tasks = await readTasks()

        if (tasks.length > 0) {
            const card = createTaskCard(tasks[0])

            taskList.replaceChildren(card)
        }

    } catch (error) {
        console.log(error)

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

async function removeTask(id) {
  try {
    const removed = await deleteTask(id)
    console.log("Task deleted:", removed)

  } catch (error) {
    console.log(error.message)

  } finally {
    console.log("Operation finished")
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


showTasks()