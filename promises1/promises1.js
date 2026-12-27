// Promise é uma classe nativa do JavaScript.
// new cria uma nova instância (objeto) dessa classe.
// promessa é uma variável que armazena um objeto do tipo Promise.
let promessa = new Promise((resolve, reject) => {

    let resultado = true
    let tempo = 3000

    setTimeout(() => {//Espera 3 seg e executa o if

        if (resultado) {
            resolve("Deu tudo certo")
        } else {
            reject("Deu tudo errado")
        }

    }, tempo)

})

promessa.then((retorno) => {//O .then() é executado quando a Promise é resolvida com sucesso (resolve). O parâmetro retorno recebe a mensagem passada pelo resolve().
    console.log(retorno)
})

promessa.catch((erro) => {//O .catch() é executado quando a Promise é rejeitada (reject). O parametro erro recebe a mensagem passada pelo reject().
    console.log(erro)
})

promessa.finally(() => {
    console.log("Processamento finalizado")
})

/* 
-new Promise(): cria uma promessa.
-resolve: função chamada quando a operação é concluída com sucesso.
-reject: função chamada quando ocorre uma falha.
-resultado: variável que determina se a operação terá sucesso ou falha.
*/