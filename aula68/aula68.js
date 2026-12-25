class Carro {//Classe pai
    constructor(tipo, estagioturbo) {
        this.turbo = new Turbo(estagioturbo)
        if (tipo == 1) {
            this.velMax = 120
            this.nome = "normal"
        } else if (tipo == 2) {
            this.velMax = 160
            this.nome = "esportivo"
        } else if (tipo == 3) {
            this.velMax = 200
            this.nome = "super"
        }
        this.velMax += this.turbo.pot
    }

    info() {
        console.log(this.nome)
        console.log(this.velMax)
        console.log(this.turbo)
        console.log("-----------------------")
    }
}

//Classe CarroEspecial herda a classe Carro
class CarroEspecial extends Carro {//Classe filho
    constructor(estagioturbo) {//Detalhe: No CarroEspecial será necessario passar somente o estagioturbo 
        super(4, estagioturbo)//super: invoca o construtor da classe pai
        this.velMax = 300 + this.turbo.pot
        this.nome = "Carro especial"

        //O "super(4, estagioturbo)"" executa o construtor de Carro. Como o tipo 4 não corresponde a nenhuma condição, nome e velMax não recebem valores nesse momento. Depois, a classe filha atribui os valores desejados.
    }
    //POLIMORFISMO
    //Tanto a classe Carro quanto a classe CarroEspecial possuem um método com o mesmo nome(info), mas cada uma executa esse método de maneira diferente. Isso é chamado de sobrescrita de método (Override).


    info(){
        console.log(`Nome....:${this.nome}`)
        console.log(`Vel.Max.:${this.velMax}`)
        console.log(`Turbo...:${this.turbo.pot}`)
        console.log("-----------------------")
    }
}

class Turbo {
    constructor(e) {
        if (e == 0) {
            this.pot = 0
        } else if (e == 1) {
            this.pot = 50
        } else if (e == 2) {
            this.pot = 75
        } else if (e == 3) {
            this.pot = 100
        }
    }
}

const c1 = new Carro(1, 0)
const c2 = new Carro(1, 1)
const c3 = new CarroEspecial(3)

c1.info()
c2.info()
c3.info()


