const somar=val=>{ // recebe o array valores //10, 5, 15
    let res=0
    for(v of val)// v recebe os valores do array "val"
        res+=v 
    return res        
}

const soma=(...valores)=>{// soma recebe os valores
    return somar(valores)// retorna o resultado da função somar
}

console.log(soma(10,5,15))

