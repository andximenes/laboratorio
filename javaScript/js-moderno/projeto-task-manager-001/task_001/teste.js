//DATABASE
const tasks = [
  {
    id: 1,
    title: "Estudar JavaScript",
    completed: false
  },
  {
    id: 2,
    title: "Praticar Fetch",
    completed: false
  }
]

//CREATE
function createTask(tasks, taskTitle) {
    //------Validações------

    isArray(tasks)
    const title = validString(taskTitle)

    //------Verifica qual é o maior id------

    const maxId = maximumId(tasks)

    //------Cria um objeto------
    const newRegistration = {
        id: maxId + 1,
        title: title,
        completed: false
    }

    const newTasks = [...tasks, newRegistration]

    return newTasks
}

//READ
function readTask(tasks) {
    isArray(tasks)

    const copiedTasks = tasks.map((task) => {
        const taskCopy = {
        id: task.id,
        title: task.title,
        completed: task.completed
        };

        return taskCopy;
    });

    return copiedTasks
}

//UPDATE
function updateTask(tasks, id, newTitle, completed) {
    //-----validações-----
    isArray(tasks)

    const title = validString(newTitle)

    isANumber(id)

    const existId = tasks.some((task) => {
        return id === task.id
    })

    if(!existId) {
        throw new Error("id not found")
    }

    if (typeof completed !== "boolean") {
        throw new Error("Completed must be a boolean");
    }

    //-----Atualiza o título e completed-----

    const updateTitle = tasks.map((task) => {
        return id === task.id
        ? {...task, title: title, completed: completed} 
        : task 
    })

    return updateTitle

}


//DELETE
function deleteTask(tasks, id) {
  isArray(tasks);
  isANumber(id);

  const taskToDelete = tasks.find(function (task) {
    return task.id === id;
  });

  if (!taskToDelete) {
    throw new Error("Task not found");
  }

  if (!taskToDelete.completed) {
    throw new Error("The task needs to be completed in order to delete it");
  }

  return tasks.filter(function (task) {
    return task.id !== id;
  });
}

function searchingTask(tasks, taskTitle) {
    // Validações e normalização
    isArray(tasks)

    const normalizedSearch = validString(taskTitle).toLowerCase()

    // Pesquisa das tarefas
    const matchingTasks = tasks.filter((task) => {
        return task.title.toLowerCase().includes(normalizedSearch)
    })

    return matchingTasks
}


//------FUNÇÕES UTILITÁRIAS------

//verifica se é uma string
function validString(taskTitle) {
    if(typeof taskTitle !== "string") {
        throw new Error("The field must be a string")
    }

    const title = taskTitle.trim()

    if(title === "") {
        throw new Error("The field is not be empty")
    }

    return title
}

//Verifica se é um array
function isArray(tasks) {
    if(!Array.isArray(tasks)) {
        throw new Error("Não é um array")
    }
}

//maximum id
function maximumId(tasks) {
     const maxId = tasks.reduce((acc, task) => {
        return task.id > acc
        ? task.id
        : acc
    }, 0)

    return maxId
}

// isInteger
function isANumber(id) {
    if(!Number.isInteger(id) || id <= 0) {
        throw new Error("Invalid Id. The id nust a integer number")
    }
}

//-------Test-------

//CREATE
console.log("[INITAL DATABASE] - ",readTask(tasks))

let result = createTask(tasks, "  New Tasks Added  ")
console.log("[CREATE A NEW TASK] - ",readTask(result) )

//READ
result = readTask(result)

//UPDATE
result = updateTask(result, 2, "Título alterado!", true)
console.log("[UPDATE TASK] - ",readTask(result))

//DELETE

result = updateTask(result, 3, "New task added", true)
console.log("[UPDATE TASK] - ",readTask(result))

//SEARCH
console.log("[SEARCHING]", searchingTask(result, "Título"))

result = deleteTask(result, 2)
result = deleteTask(result, 3)
console.log("[DELETE TASK] - ", readTask(result))
