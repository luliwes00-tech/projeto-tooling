/* ------------------------- exercicio de for e listas
const nomes = [

{nome: "luiza", sabor: "chocolate"},
{nome: "laura", sabor: "morango"},
{nome: "manu", sabor: "caju"}
]

for(i=0; i<nomes.length; i++){
    console.log(nomes[i])
}

*/

let donuts = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
let i;

for (i = 0; i < donuts.length; i++) {

  if (donuts[i] % 3 == 0) {
    console.log(`é chocolate: ${donuts[i]}`);
  }
  else {
    console.log(`é baunilha: ${donuts[i]}`)
  }

}
