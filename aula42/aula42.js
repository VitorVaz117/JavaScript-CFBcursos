const idades=[15,21,30,17,18,44,12,50]

const filtroMaior18=(valor)=>{
    if(valor >= 18)
    return valor
}

const maior=idades.filter(filtroMaior18)

const filtroMenor18=(valor)=>{
    if(valor < 18)
    return valor
}

const menor=idades.filter(filtroMenor18)

console.log("Array com todas as idades: " + idades)
console.log("Array maior ou igual a 18 anos: " + maior)
console.log("Array menor que 18 anos: " + menor)


