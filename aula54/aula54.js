const caixa=document.querySelector("#caixa")

let mapa = new Map()// Variável mapa que armazena uma estrutura de dados do tipo Map, permitindo armazenar informações em pares de chave e valor (key/value).

//Uma característica importante do Map é que as chaves precisam ser únicas, mas os valores podem se repetir.

//Inclusive, as chaves podem ser de diferentes tipos: strings, números, objetos etc.

mapa.set("curso","Javascript") 
mapa.set(10,"CFB cursos")
mapa.set(1,100)
mapa.set("canal",100)

//console.log(mapa)

//caixa.innerHTML=mapa.get("curso")//O método get() procura uma chave específica e retorna o valor correspondente.

//O método has() verifica se uma chave existe.
if(mapa.has("canal")){
    caixa.innerHTML="A chave existe na coleção"
}else{
    caixa.innerHTML="A chave NÂO esta na coleção"
}

