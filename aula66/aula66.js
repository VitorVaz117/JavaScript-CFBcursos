class Npc {
    static alerta = false
    constructor(energia) {
        this.energia = energia
        //this.alerta = false
    }
    info = function () {
        console.log(`Energia: ${this.energia}`)
        console.log(`Alerta: ${Npc.alerta ? "Sim" : "Não"}`)
        console.log("---------------------")
        /* 
        - info: nome da propriedade.
        - function(): função atribuída a essa propriedade.

        Como ela pertence a um objeto e executa uma ação, também podemos chamá-la de método.
        */
    }
}

const npc1 = new Npc(100)
const npc2 = new Npc(80)
const npc3 = new Npc(30)

Npc.alerta = true//Quando você utiliza static, a propriedade alerta passa a pertencer à classe Npc, e não aos objetos (instâncias) criados a partir dela.
//Por isso, você acessa diretamente pela classe


npc1.info()
npc2.info()
npc3.info()




