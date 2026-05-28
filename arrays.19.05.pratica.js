/* ------------------exemplo com uso de push
let alunas = ["lu", "ana"]

let novoComprimento = alunas.push("sofia")

console.log(alunas)
console.log("novo comprimento do array alunas: "+ novoComprimento)
*/

let frutas = ["maçã", "kiwi", "abacaxi", "banana", "ameixa"]


for(let i=0;i<frutas.length;i++){
    //console.log("fruta favorita: " + frutas[i] + " posicao " + i) // uma fora de fazer 
    console.log(`fruta favorita: ${frutas[i]} ${i}`)                // outra forma de fazer
}




/* ---------------------- uso de push com a lista acima
let novaFruta = frutas.push("melancia")

console.log(frutas)
console.log("nova lista de frutas: "+ novaFruta)
*/
