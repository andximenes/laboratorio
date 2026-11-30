async function getTasks() {
    const response = await fetch("http://localhost:3000/tasks")

    //verifications
    
    if(!response.ok) {
        throw new Error("Erro ao buscar tarefas")
    }

    const tasks = await response.json()
    
    return tasks
}

async function showTasks() {
    try{
        const show = await getTasks()
        console.log(show)

    } catch (error) {
        console.log(error.message)

    } finally {
        console.log("Operação finalizada")
    }
}

showTasks()