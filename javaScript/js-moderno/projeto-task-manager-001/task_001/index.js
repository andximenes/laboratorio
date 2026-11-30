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
function addTask(tasks, title) {
  // Validação do tipo
  if (typeof title !== "string") {
    throw new Error("Title must be a string")
  }

  // Normalização
  const formattedTitle = title.trim()

  // Validação do conteúdo
  if (formattedTitle === "") {
    throw new Error("Title cannot be empty")
  }

  //Com o reduce eu pego o maior id, comparo se ele é maior do que o contador, se for maior, maxId recebe o valor do maior id, se não recebe o valor do acumulador. Dentro do objeto newTask adiciono +1 ao valor de maxId para poder gerar o novo número de Id

  const maxId = tasks.reduce((acc, task) => {
    return task.id > acc ? task.id : acc
  }, 0)


  //Cria uma novo objeto 
  const newTask = {
    id: maxId + 1,
    title: formattedTitle,
    completed: false
  }

  //Adiciono esse novo objeto ao array e faço uma cópia para o novo array newTasks
  const newTasks =  [...tasks, newTask]

  return newTasks
}

//READ
function readAllTasksSafe(tasks) {
  if (!Array.isArray(tasks)) {
    return [];
  }

  const copiedTasks = tasks.map((task) => {
    const taskCopy = {
      id: task.id,
      title: task.title,
      completed: task.completed
    };

    return taskCopy;
  });

  return copiedTasks;
}


//UPDATE
function updateTask(tasks, id, newTitle) {
    //verificações de título
    if(typeof newTitle !== "string") {
        throw new Error("Title need to be a String")
    }

    const title = newTitle.trim()

    if(title === "") {
        throw new Error("Title is not empty")
    }

    //Verificações do id
    if (!Number.isInteger(id) || id <= 0) {
        throw new Error("ID must be a positive integer")
    }

    const taskExists = tasks.some((task) => {
        return id === task.id
    })

    if (!taskExists) {
        throw new Error("Task not found")
    }

    //Altualiza a propriedade title
    const taskUpdated = tasks.map((task) => {
        return task.id === id 
        ? {...task, title: title} 
        : task
    })

    return taskUpdated
}


function deleteTask(tasks, id) {
  if (!Array.isArray(tasks)) {
    return [];
  }

  //Verificações do id
  if (!Number.isInteger(id) || id <= 0) {
      throw new Error("ID must be a positive integer")
  }

  const remove = tasks.filter((task) => {
    return task.id !== id
  })

  return remove
}

// ----TESTES----

// --- TESTES: READ ---
console.log("READ:", readAllTasksSafe(tasks));
console.log("READ com entrada inválida:", readAllTasksSafe(null)); // []

// --- TESTES: CREATE ---

// 1. Cria a cópia segura do array original `tasks`
let myTasks = readAllTasksSafe(tasks);

// 2. Lê a cópia
console.log("Cópia inicial:", myTasks);

// 3. Adiciona na cópia (reatribuindo o retorno para myTasks)
myTasks = addTask(myTasks, "Estudar Node.js");
console.log("Após adicionar:", myTasks);

// 4. Atualiza um item na cópia (ex.: id 1)
myTasks = updateTask(myTasks, 1, "Estudar JavaScript Moderno");
console.log("Após atualizar id 1:", myTasks);

// 5. Lê novamente a cópia de forma segura
console.log("Leitura final da cópia:", readAllTasksSafe(myTasks));

// 6. Confere que o array `tasks` original continuou igual
console.log("Original intacto:", tasks);

//7.Remove uma task
myTasks = deleteTask([], 2)
console.log("task removida: ", myTasks)