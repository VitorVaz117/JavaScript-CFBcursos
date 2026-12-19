const dc1=document.getElementById("c1")
const dc2=document.getElementById("c2")
const dc3=document.getElementById("c3")
const dc4=document.getElementById("c4")
const dc5=document.getElementById("c5")
const dc6=document.getElementById("c6")

const arrayElementos=[dc1,dc2,dc3,dc4,dc5,dc6]

// --- Convertendo uma HTMLCollection em array ---

let colecaoHTML=[...document.getElementsByTagName("div")]//Com o operador Spread (...) a variavel colecaoHTML agora não tem mais um HTMLcollection, mas sim um array de elementos. // permitindo utilizar os métodos da classe Array, como map(), forEach(), filter(), entre outros.

colecaoHTML.map((e)=>{ // Percorre o array e imprime cada elemento HTML.
    console.log(e);
})



