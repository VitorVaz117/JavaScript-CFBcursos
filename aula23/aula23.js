function soma(...valores){//Espalha os valores em um array
    let tam = valores.length
    let res = 0
    for(let v of valores){// v recebe os valores do array "valores"
        res+=v
    }
    return res//retorna a soma
}

console.log(soma(10,5,3,7))

