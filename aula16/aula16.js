const objs = document.getElementsByTagName("div")//Obtém todos os elementos HTML que possuem a tag div e armazena a coleção na constante objs.


let num=[10,20,30,40,50]

console.log('FOR OF')
for(o of objs){// retorna os elementos da coleção
               // Percorre a coleção e atribui diretamente cada elemento HTML à variável o.
    console.log(o);
}

console.log('FOR IN')
for(o in objs){ // Percorre a coleção e atribui à variável o os índices (posições) dos elementos.
    console.log(o);
}
/*

Uma observação importante:

getElementsByTagName() retorna uma coleção do tipo HTMLCollection, não um array.

- for...of: percorre os elementos HTML da coleção.
- for...in: percorre as propriedades enumeráveis da coleção, incluindo 
propriedades que não são necessariamente índices dos elementos.

Portanto, não é garantido que o for...in retorne somente as posições dos elementos.

*/


