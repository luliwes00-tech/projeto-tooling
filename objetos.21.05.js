let perfil = {
    //nome: "luiza",
    idade: 26,
    cidade: "porto alegre"
}

perfil.idade = 22
perfil.cidade = "sao paulo"

//console.log(`Olá, ${perfil.nome} atualmente vc tem ${perfil.idade} anos e reside em ${perfil.cidade}`)


let participantes = [
    { nome: "Luiza", confirmada: true},
    {nome: "Ana", confirmada: false},
    {nome: "Julia", confirmada: true}
]

for(let i=0; i<participantes.length; i++){
    if(participantes[i].confirmada === true)
        console.log(`As pessoas que comparecerão são: ${participantes[i].nome}`)
}
