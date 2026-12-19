












const converterInt=(e)=>parseInt(e)
let num=['1','2','3','4','5'].map(converterInt)
console.log(num)





/*
const el=document.getElementsByTagName("div")
//getElementsByTagName("div") busca todos os elementos HTML com a tag div.
//O resultado é uma coleção chamada HTMLCollection
//Essa coleção não é um array tradicional

const val=Array.prototype.map.call(el,({innerHTML})=>innerHTML)
console.log(val)
*/
/* 
Por que usar call()?

Porque el é uma HTMLCollection, e não um array. O call() permite utilizar o método map() do Array nessa coleção.
*/

/*
- HTMLCollection: coleção de elementos HTML.
- Array.prototype.map.call(): utiliza o map de Array em outra coleção iterável ou semelhante a array.
- innerHTML: acessa o conteúdo HTML interno do elemento.
- {innerHTML}: desestruturação de objeto.
*/























// const cursos=['HTML','CSS','Javascript','PHP','React']

// //Percorrendo um array e retornando ele para outro
// let c=cursos.map((el,i)=>{
//     return el
// })

// console.log(c)


