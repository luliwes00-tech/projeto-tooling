// ---------------- diferentes operações aritméticas
let a = 10;
let b = 3;

console.log(a+b);
console.log(a%b);
console.log(a/0);

console.log(`O valor de a é: ${a}`);

console.log(a==b);

// --------------------  teste com if e else
if(b > a) {
    console.log("verdade");
}
else {
    console.log("mentira");
}

// ----------------------- comparações de valores
let idade = 26;

console.log(idade == 20);
console.log(idade > 17);
console.log(idade < 30);

5 == "5";

// ----------- exercicio com true e false
let temCarteira = true;
let estaLogado = false;

//AND
if (idade >= 18 && temCarteira) {
    console.log("Acesso permitido ao motorista");
}

//OR
if (idade < 18 || !estaLogado) {
    console.log("Acesso negado");
}

//NOT
if(!estaLogado) {
    console.log("Faça login para acessar");

}