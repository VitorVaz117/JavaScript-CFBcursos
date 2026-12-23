//Classe pessoa
class Pessoa{
    // Método construtor chamado automaticamente quando instanciamos um objeto dessa classe.
    constructor(pnome){
        this.nome=pnome//atribui o valor recebido pelo parâmetro à propriedade do objeto.
    }

}

let p1=new Pessoa("Vitor")//Como agora o construtor tem um parametro, entao eu sou preciso a passar um ao instanciar a classe. Caso eu não faça isso resultará em undefined.

let p2=new Pessoa("Rafael")
let p3=new Pessoa("Bruno")

console.log(p1.nome);
console.log(p2.nome);
console.log(p3.nome);


