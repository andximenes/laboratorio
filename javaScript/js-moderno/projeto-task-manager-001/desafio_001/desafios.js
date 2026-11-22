const tasks = [
  {
    id: 1,
    title: "Estudar JavaScript",
    completed: false
  },
  {
    id: 2,
    title: "Praticar métodos de array",
    completed: true
  },
  {
    id: 3,
    title: "Revisar funções assíncronas",
    completed: false
  }
]

//------Desafio A — Filtrar tarefas pendentes------
// Obter um novo array contendo apenas tarefas cujo completed seja false

console.log("Desafio A")

const pendingTasks = tasks.filter((task) => {
  // return task.completed !== true
  return !task.completed
  
})

console.log("original array", tasks)
console.log("Tasks with status false: ", pendingTasks)

// Desafio B — Concluir uma tarefa
// Criar um novo array em que a tarefa de id: 1 tenha completed: true, sem modificar o array original.

console.log("Desafio B")

const newTasks2 = tasks.map((task) => {
  if(task.id === 1) {
    return {
      ...task,
      completed: true
    }
  }
  return task
})

console.log("Original array: ", tasks)
console.log("new array: ", newTasks2)


// Desafio C — Excluir uma tarefa
// Criar um novo array sem a tarefa de id: 2, preservando o array original.

console.log("Desafio C")

const newTasks3 = tasks.filter((task) => {
    return task.id !== 2
})

console.log("original array: ", tasks)
console.log("new Array", newTasks3)

