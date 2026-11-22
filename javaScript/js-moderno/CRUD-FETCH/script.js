import {
    listarTarefas,
    criarTarefa,
    atualizarConclusao,
    apagarTarefa
} from "./api.js"

// Pega o conteúdo do HTML
const form = document.getElementById("form")
const title = document.getElementById("title")
const tasks = document.getElementById("tasks")

title.oninput = () => {
    removeNumbers(title)
}

// Formulário
form.onsubmit = async (event) => {
    event.preventDefault()

    const taskTitle = title.value.trim()

    if (taskTitle === "") {
        alert("A tarefa não pode ser vazia")
        console.warn("[CREATE] Tentativa de criar uma tarefa sem título.")
        return
    }

    //CRIA UMA NOVA TAREFA
    try {
        const novaTarefa = await criarTarefa(taskTitle)
        console.log("[CREATE] Tarefa criada:", novaTarefa)

    } catch (error) {
        console.error("[CREATE] Erro ao criar a tarefa:", error)
        alert("Não foi possível criar a tarefa. Consulte o Console.")
        return
    }

    //CARREGA A LISTA
    try {
        await loadTasks()
        title.value = ""

    } catch (error) {
        console.error("[READ] A tarefa foi criada, mas a lista não pôde ser atualizada:", error)
        alert("A tarefa foi criada, mas a lista não pôde ser atualizada.")
    }
}

// Mostra as tarefas na tela
function renderTasks(taskList) {
    tasks.replaceChildren()

    taskList.forEach((task) => {
        const li = document.createElement("li")
        const span = document.createElement("span")
        const checkBox = document.createElement("input")
        const button = document.createElement("button")

        span.textContent = task.titulo

        checkBox.type = "checkbox"
        checkBox.checked = task.concluida

        // Atualiza a conclusão quando o checkbox muda
        checkBox.onchange = async () => {
            const novoEstado = checkBox.checked

            try {
                const tarefaAtualizada = await atualizarConclusao(
                    task.id,
                    novoEstado
                )

                console.log("[UPDATE] Conclusão atualizada:", tarefaAtualizada)
            } catch (error) {
                checkBox.checked = !novoEstado
                console.error("[UPDATE] Erro ao atualizar a tarefa:", error)
            }
        }

        button.textContent = "Apagar"
        button.type = "button"

        // Apaga somente tarefas concluídas
        button.onclick = async () => {
            //SE O CHECKBOX NÃO ESTIVER COMO TRUE NÃO DEIXA APAGAR
            if (!checkBox.checked) {
                const mensagem = `A tarefa "${task.titulo}" precisa estar concluída para ser apagada.`

                console.warn("[DELETE]", mensagem)

                alert(mensagem)

                return
            }

            //APAGA A TASK
            try {
                await apagarTarefa(task.id)
                console.log(`[DELETE] Tarefa ${task.id} - "${task.titulo}" excluída com sucesso.`)

            } catch (error) {
                console.error("[DELETE] Erro ao apagar a tarefa:", error)
                alert("Não foi possível apagar a tarefa. Consulte o Console.")
                return
            }

            //CARREGA AS TASKS
            try {
                await loadTasks()
                
            } catch (error) {
                console.error("[READ] A tarefa foi apagada, mas a lista não pôde ser atualizada:", error)
            }
        }

        li.append(span, checkBox, button)
        tasks.append(li)
    })
}

// Função auxiliar
function removeNumbers(inputText) {
    inputText.value = inputText.value.replace(/\d/g, "")
}

// Carrega as tarefas do servidor e atualiza a tela
async function loadTasks() {
    const taskList = await listarTarefas()

    console.log("[READ] Tarefas carregadas:", taskList)
    renderTasks(taskList)
}

// Carrega as tarefas quando a página abre
loadTasks().catch((error) => {
    console.error("[READ] Erro ao carregar as tarefas:", error)
})