//Classe carro
class Carro {
    // Método construtor chamado automaticamente quando instanciamos um objeto dessa classe.
    constructor(pnome, ptipo) {
        this.nome = pnome//atribui o valor recebido pelo parâmetro pnome à propriedade do objeto.

        if (ptipo == 1) {
            this.tipo = "Esportivo"
            this.velmax = 300
        } else if (ptipo == 2) {
            this.tipo = "Utilitário"
            this.velmax = 100
        } else if (ptipo == 3) {
            this.tipo = "Passeio"
            this.velmax = 160
        } else {
            this.tipo = "Militar"
            this.velmax = 180
        }
    }

    getNome(){
        return this.nome
    }

    getTipo(){
        return this.tipo
    }

    getVelMax(){
        return this.velmax
    }

    setNome(nome){
        return this.nome=nome
    }

    info(){//info() é um método da classe Carro que faz a impressao das propriedades do carro
        console.log("Nome.: " + this.nome)
        console.log("Tipo.: " + this.tipo)
        console.log("V.Max.: " + this.velmax)
        console.log("--------------------")
    }

}

let c1 = new Carro("Rapidao",1)
let c2 = new Carro("Super Luxo",2)
let c3 = new Carro("Bombadao",4)
let c4 = new Carro("Carrega tudo",3)


c1.info()
//c2.info()
//c3.info()
//c4.info()

c1.setNome("SUPER VELOZ")
console.log(c1.getNome())
console.log(c1.getTipo())



