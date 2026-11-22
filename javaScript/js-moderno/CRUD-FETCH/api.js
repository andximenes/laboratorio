const API_URL = "http://localhost:3000/tarefas"

//READ
export async function listarTarefas() {
    //Espera a resposta
    const resposta = await fetch(API_URL)

    //confere se deu certo
    if(!resposta.ok) {
        throw new Error(`Não consegui listar as tarefas. Status: ${resposta.status}`)
    }

    //converte o texto JSON em um array JS
    const tarefas = await resposta.json()
    return tarefas
}


//CREATE
export async function criarTarefa(titulo) {

    //Monta o bilhete, Qual o método, o tipo do conteúdo e o que estamos enviando
    const resposta = await fetch(API_URL, {
        method: "POST",                                //estou criando algo
        headers: {"Content-type": "application/json"}, //o que vai é um JSON
        body: JSON.stringify({                         //transforma o texto em JSON
            
            titulo: titulo,
            concluida: false
        })
    })

    if(!resposta.ok) {
        throw new Error(`Não consegui criar a tarefa. Status: ${resposta.status}`)
    }

    //O servidor devolve a tarefa já com o ID gerado
    return resposta.json()
}


//UPDATE
export async function atualizarConclusao(id, concluida) {
    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "PATCH",
        headers: {"Content-type": "application/json"},
        body: JSON.stringify({
            concluida: concluida
        })
    })

    if(!resposta.ok) {
        throw new Error(`Não foi possível atualiar a tarefa. Status ${resposta.status}`)
    }

    return resposta.json()
}

//DELETE
export async function apagarTarefa(id) {
    const resposta = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
        
    })

    if(!resposta.ok) {
        throw new Error(`Não consegui apagar a tarefa ${id}. Status ${resposta.status}`)
    }

}