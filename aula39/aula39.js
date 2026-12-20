const caixa1=document.querySelector("#caixa1")
const btn_c=[...document.querySelectorAll(".curso")]

console.log(caixa1.hasChildNodes()); //verifica se possuie filho (tipo: boolean)

console.log(btn_c[0].children.length > 0 ? "Possui filhos" : "Não possui filhos")// // Acessa o primeiro elemento do array btn_c e verifica se ele possui pelo menos um elemento HTML filho direto.

/*
Vamos dividir:
- btn_c[0]: acessa o primeiro elemento do array btn_c.
- .children: retorna uma coleção contendo os elementos HTML filhos diretos.
- .length: informa a quantidade de elementos filhos.
- > 0: verifica se existe pelo menos um elemento filho.
- ? :: operador ternário, escolhe qual mensagem será retornada.
*/

