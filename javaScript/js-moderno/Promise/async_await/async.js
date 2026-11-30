const tasks = [
  { id: 1, title: "Estudar JavaScript", completed: false },
  { id: 2, title: "Praticar Fetch", completed: true },
  { id: 3, title: "Estudar React", completed: false }
]


async function getTasks() {
    const newTask = tasks.map((task) => {
        const copyTasks = {
            id: task.id,
            title: task.title,
            completed: task.completed
        }

        return copyTasks
    }) 

    return newTask
}

async function showTasks() {
    const result = await getTasks()
    
    console.log(result)
}

showTasks()