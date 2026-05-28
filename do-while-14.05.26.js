let cardapio

const prompt = require('prompt-sync')();
const resposta = parseInt(prompt('Escolha uma opção:'));


while(resposta != 4){
    
    switch(resposta) {
        case 1: 
        console.log("Ver o cardápio")
        break
        case 2:
        console.log("Fazer um pedido")
        break
        case 3:
        console.log("Falar com um atendente")
        break
        case 4:
        console.log("Sair")
        break
    }
resposta = parseInt(prompt('Escolha uma opção:'));
}