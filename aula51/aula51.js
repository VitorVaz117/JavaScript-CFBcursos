const valores=[10,8,9,2]//O Array é uma coleção iteravel
const it_valores=valores[Symbol.iterator]()

console.log(valores);
console.log(it_valores.next());//10
console.log(it_valores.next());//8


