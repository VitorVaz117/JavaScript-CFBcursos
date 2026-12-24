//Objetos Literais

//objeto chamado Pessoa com uma propriedade nome, cujo valor é "Bruno".
const Pessoa={
    nome:"Bruno"
}
//Diferente das classe aqui vc não está criando novos objetos. Está criando duas variáveis que apontam para o mesmo objeto na memória.
const p2=Pessoa
const p3=Pessoa

p3.nome="Cladisvardson"

console.log(Pessoa.nome);
console.log(p2.nome)
console.log(p3.nome)

