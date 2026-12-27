class Jogador {
    constructor(nome) {
        this.nome = nome
        this.id = Symbol()
    }
}

let jogadores = [new Jogador("j1"), new Jogador("j2"), new Jogador("j3"), new Jogador("j4"), new Jogador("j1"), new Jogador("j3"),]

//Escolhendo jogador especifico

jogadores = jogadores.filter((j) => {
    return j.nome == "j1"
})

console.log(jogadores)
//console.log(s1); //Symbol

