const tasks = [
  { id: 1, title: "Estudar JavaScript", completed: false },
  { id: 2, title: "Praticar Fetch", completed: true },
  { id: 3, title: "Estudar React", completed: false },
  { id: 4, title: "Revisar arrays", completed: true },
  { id: 5, title: "Estudar Node.js", completed: false }
]

//------Desafio 1 — Buscar tarefa por ID------
//Crie uma função que receba o array e um ID e retorne a tarefa correspondente.

// Desafio 1 — Buscar tarefa por ID
function getTask(tasks, id) {
  if (!Number.isInteger(id)) {
    console.log("Erro: o id deve ser um número inteiro.");
    return null;
  }

  const taskFound = tasks.find((task) => {
    return task.id === id
  })

  if (!taskFound) {
    console.log("Erro: ID não encontrado.");
    return null;
  }

  return taskFound;
}
console.log(getTask(tasks, 5))
console.log(getTask([], 1))



//------Desafio 2 — Listar tarefas pendentes------
//Retorne um novo array contendo apenas tarefas com completed: false.                                                                                                               
function getPendingTasks(tasks) {
  const pendingTasks = tasks.filter((task) => {
    return task.completed === false
  })

  return pendingTasks
}

console.log("Desafio 2", getPendingTasks(tasks))
console.log(getPendingTasks(tasks).length === 3)


//Desafio 3 — Verificar tarefa concluída
//Retorne true se existir pelo menos uma tarefa concluída.

function hasCompletedTask(tasks) {
  const completedTasks = tasks.some((task) => {
    return task.completed === true
  })

  if(completedTasks) {
    const task = tasks.filter((task) => {
      return task.completed
    })

    console.log("Desafio 3 - Has completed tasks:", task)
  }
  
  return completedTasks

}

console.log("Desafio 3", hasCompletedTask(tasks))


//Desafio 4 — Verificar se todas estão concluídas
//Retorne true somente quando todas as tarefas estiverem concluídas.

function allTasksCompleted(tasks) {
  //Verifica se é um array ou se o array é vazio
  if (!Array.isArray(tasks) || tasks.length === 0) {
    console.log("Desafio 4 - No tasks to complete");
    return false;
  }

  const allTasks = tasks.every((tasks) => {
    return tasks.completed
  })

  if(!allTasks) {
    console.log("Desafio 4 - There are unfinished tasks")
    
  } else {
      const allCompleted = tasks.filter((task) => {
      return task.completed
    })

    console.log("All tasks completed:" , allCompleted)
  }

  return allTasks
}

console.log("Desafio 4: ", allTasksCompleted(tasks))
console.log("every: ", allTasksCompleted([]))


// Desafio 5 — Extrair títulos
//Crie um novo array contendo somente os títulos das tarefas.

function getTitles(tasks) {
  const titles = tasks.map((task) => {
    return task.title
  })

  return titles
}

console.log("Desafio 5", getTitles(tasks))

//Desafio 5.1 — Extrair IDs

function getIds(tasks) {
  const ids = tasks.map((task) => {
    return task.id
  })

  return ids
}

console.log("Desafio 5.1: ", getIds(tasks))


//Desafio 5.2 — Transformar títulos em maiúsculas

function getUppercaseTitles(tasks) {
  const titles = tasks.map((task) => {
    return task.title.toUpperCase()
  })

  return titles
}

const result = getUppercaseTitles(tasks)

console.log("Desafio 5.2 — Transformar títulos em maiúsculas", result)
console.log(result.length === 5)
console.log(result[0] === "ESTUDAR JAVASCRIPT")
console.log(result[1] === "PRATICAR FETCH")
console.log(tasks[0].title === "Estudar JavaScript")
console.log(getUppercaseTitles([]).length === 0)


//Desafio 5.3 — Extrair o status das tarefas

function getTaskStatus(tasks) {
  const statusTask = tasks.map((task) => {
    return task.completed ? "Concluída" : "Pendente"
  })
  
  return statusTask
}

const statusResult = getTaskStatus(tasks)

console.log(statusResult.length === 5)
console.log(statusResult[0] === "Pendente")
console.log(statusResult[1] === "Concluída")
console.log(tasks[0].completed === false)
console.log(getTaskStatus([]).length === 0)


// Desafio 5.4 — Extrair os títulos das tarefas pendentes em maiúsculas.
function getPendingTitles(tasks) {
  const pendingTasks = tasks.filter((task) => {
    return !task.completed
  });

  const formattedTitles = pendingTasks.map((task) => {
    return task.title.toUpperCase()

  })

  return formattedTitles;
}

console.log(getPendingTitles(tasks));


//Desafio 5.5 — Extrair IDs das tarefas concluídas

function getCompletedIds(tasks) {
  return tasks
  .filter((task) => task.completed)
  .map((task) => task.id)
}

console.log(getCompletedIds(tasks))


// Desafio 5.6 — Contar tarefas que começam com "Estudar"
function countStudyTasks(tasks) {
  const count = tasks.filter((task) => {
    return task.title.startsWith("Estudar")
  })

  return count.length
}

console.log("Tasks que começão com 'Estudar ': ", countStudyTasks(tasks))
console.log(countStudyTasks(tasks) === 3)
console.log(countStudyTasks([]) === 0)

// Exercício A — Contar tarefas pendentes
// Utilize o array tasks que já estamos trabalhando.

function countPendingTasks(tasks) {
  const pendingTask = tasks.filter((task) => {
    return !task.completed
  })

  return pendingTask.length
}

console.log(countPendingTasks(tasks))


// Exercício B — Contar tarefas concluídas
function countCompletedTasks(tasks) {
  const completedTasks = tasks.filter((task) => {
    return task.completed
  })

  return completedTasks.length
}

console.log(countCompletedTasks(tasks))


//Exercício C — Contar títulos com mais de 15 caracteres
function countLongTitles(tasks) {
  const title = tasks.filter((task) => {
    return task.title.length > 15
  })

  return title.length
}

console.log(countLongTitles(tasks))



//desafio — 5.7
// Gerar um array de objetos simplificados.

function getSimplifiedPendingTasks(tasks) {
  const pendingTask = tasks.filter((task) => !task.completed)


  // Etapa 2: transformar as tarefas selecionadas
  const simplifiedTasks = pendingTask.map((task) => {
    return {
      id: task.id,
      title: task.title
    }
  })

  return simplifiedTasks
}

const simplifiedTasks = getSimplifiedPendingTasks(tasks)

console.log(simplifiedTasks)
console.log(simplifiedTasks.length === 3)
console.log(simplifiedTasks[0].id === 1)
console.log(simplifiedTasks[0].title === "Estudar JavaScript")
console.log(simplifiedTasks[0].completed === undefined)
console.log(tasks[0].completed === false)
console.log(simplifiedTasks[0] !== tasks[0])
console.log(getSimplifiedPendingTasks([]).length === 0)


//5.8
function allPendingTasksAreStudy(tasks) {
  // 1. Filtrar as tarefas pendentes
  const pendingTasks = tasks.filter((task) => !task.completed)

  // 2. Verificar se todas começam com "Estudar"
  const verify = pendingTasks.every((task) => {
    return task.title.startsWith("Estudar")
  })

  // 3. Retornar o booleano
  return verify
}

console.log("All pendind tasks", allPendingTasksAreStudy(tasks))