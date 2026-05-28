let nome = "luiza"
let cidade = "porto alegre"

function exibircabecalho () {
//console.log("=== Workshop DIGIPORT ===");
//console.log(`bem vinda aluna ${nome} da cidade ${cidade}`);

}

exibircabecalho()
exibircabecalho()
exibircabecalho()

//------------------------------------ exercicio com return-------------------------

function statusPresenca(confirmadah){

if(confirmadah){
        console.log("confirmadah")
    }else{
        console.log("pendente")
    }
}

//let status = statusPresenca(confirmada)

//console.log(`beatriz esta ${status}`)

//-----------------------------------------exercicio com array----------------------------------
let participantes = [
    {nome: "Luiza", confirmadaaa: true},
    {nome: "Ana", confirmadaaa: false},
    {nome: "Julia", confirmadaaa: true}
]

function exibirParticipantes(p){

    console.log(`ola ${p.nome} `);
}

for(let p of participantes){
   // exibirParticipantes(p);
}

//----------------------------------desafio------------------------

let ListaCompleta = [
    {nome: "luiza", cidade: "porto alegre", confirmada: true},
    {nome: "ana", cidade: "florianopolis", confirmada: true},
    {nome: "julia", cidade: "sao paulo", confirmada: false}
]

function statuspresencah(confirmada){
    if(confirmada){
        console.log("confirmada")
    }else{
        console.log("pendente")
    }
}

function exibirparticipantehh(q){
    statuspresencah(q)
   
    }
for(let q of ListaCompleta){
     console.log(`${q.nome} em ${q.cidade}`)
}
