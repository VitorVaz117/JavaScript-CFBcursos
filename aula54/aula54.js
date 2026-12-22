const caixa=document.querySelector("#caixa")

let mapa = new Map()//Variavel mapa que armazena uma estrutura de dados do tipo Map

//Cada elemento do map possue um conjunto de chave e valor

mapa.set("curso","Javascript") 
mapa.set(10,"CFB cursos")
mapa.set(1,100)
mapa.set("canal",100)//É possivel ter valores iguais, mas nao chaves iguais

//console.log(mapa)

caixa.innerHTML=mapa.get("curso")

