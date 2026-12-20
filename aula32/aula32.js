const cursosTodos=[...document.getElementsByClassName("curso")]//Classe curso
//Com o operador Spread (...) a variavel cursosTodos agora não tem mais um HTMLcollection, mas sim um array de elementos.
const cursoC1=[...document.getElementsByClassName("c1")]//Classe c1
const cursoC2=[...document.getElementsByClassName("c2")]//Classe c2

console.log(cursosTodos)
console.log(cursoC1)
console.log(cursoC2)

cursoC1.map((el)=>{
    el.classList.add("destaque")//Adiciona uma classe aos elementos do array cursosTodos
})

