// São funções que não possuem um nome associado à sua declaração.
// Podem ser atribuídas a variáveis ou utilizadas diretamente em expressões.

const f=function (...valores){
    let res = 0
    for(v of valores){// v recebe os valores do array "valores"
        res+=v
    }
    return res//retorna a soma
}

console.log(f(10,5));

