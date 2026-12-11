const task = {
    id: "1",
    title: "estudar javascript",
    completed: false
}

const tasks = [
    { id: "1", title: "Estudar JavaScript", completed: false },
    { id: "2", title: "Estudar React", completed: true },
    { id: "3", title: "Praticar Node.js", completed: false }
]

function getTaskStatus(task) {
   if(task.completed !== true) {
    return "Pendente"
   } else {
    return "Concluída"
   }
}

function formatTask(task) {
    const value = getTaskStatus(task)

    return {
        id: task.id,
        title: task.title,
        completed: value
    }
}

function formatTasks(tasks) {
    return tasks.map((task) => {
        return formatTask(task)
    })
}

console.log(formatTasks(tasks))