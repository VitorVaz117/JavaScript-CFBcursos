const objs1 = document.getElementsByTagName("div")
//getElementsByTagName: retorna uma coleção de elementos html
//Uma coleção de elementos é diferente de um array
//Então, dentro de objs eu tenho uma coleção de elementos div
const objs2 = [...document.getElementsByTagName("div")]//spread

console.log(objs1)
console.log(objs2)




