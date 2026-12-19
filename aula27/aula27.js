function* contador(){
    let i=0
    while(true){
        yield i++
    }
}

const itc=contador()

for(let i=0;i<10;i++){
    console.log(itc.next().value);
}





















/*
function* perguntas(){// Declara uma função geradora
    const nome=yield 'Qual seu nome?'
    // yield pausa a execução e retorna a pergunta.
    // nome recebe o valor enviado pelo próximo next().

    const esporte=yield 'Qual seu esporte favorito?'
    // pausa novamente e retorna a segunda pergunta.
    // esporte recebe o valor enviado pelo próximo next().

    return "Seu nome é " + nome + ', seu esporte favorito é ' + esporte
    // Finaliza a função e retorna a mensagem.
}

const itp=perguntas()
console.log(itp.next().value)// Qual seu nome?
console.log(itp.next('Bruno').value)// Qual seu esporte favorito?
console.log(itp.next('Natação').value)// Seu nome é Bruno, seu esporte favorito é Natação

*/