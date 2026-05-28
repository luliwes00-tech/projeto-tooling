const prompt = require('prompt-sync')();

let listaDeTarefas = ["limpeza", "lavar"]

function adicionarTarefa(){
    let novaTarefa = prompt('Adicione um item:')

    listaDeTarefas.push(novaTarefa)
    console.log(listaDeTarefas)
    console.log("nova tarefa adicionada")
}


function removerTarefa(){
    console.log("lista atual: " + listaDeTarefas)

    let remover = prompt("digite o item a ser removido:")

    listaDeTarefas.splice(remover, 1)
    
    console.log("lista atualizada: "+listaDeTarefas)

}
removerTarefa()