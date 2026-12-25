const numero = document.getElementById("numero")
const btn_promessa = document.getElementById("btn_promessa")

btn_promessa.addEventListener("click", (evt) => {
    numero.innerHTML = "Processando..."
    promessa()

        .then((retorno) => {//O .then() é executado quando a Promise é resolvida com sucesso (resolve). O parâmetro retorno recebe a mensagem passada pelo resolve().
            numero.innerHTML = retorno
            numero.classList.remove("erro")
            numero.classList.add("ok")
        })
        .catch((retorno) => {//O .catch() é executado quando a Promise é rejeitada (reject). O parâmetro retorno recebe a mensagem passada pelo reject().
            numero.innerHTML = retorno
            numero.classList.add("erro")
            numero.classList.remove("ok")
        })
})

const promessa = () => {
    let p = new Promise((resolve, reject) => {
        let resultado = true
        let tempo = 3000
        setTimeout(() => {
            if (resultado) {
                resolve("Deu tudo certo")
            } else {
                reject("Deu tudo errado")
            }
        }, tempo)
        /*
        O setTimeout() aguarda 3 segundos para executar a função.
        - Se resultado for true, executa resolve().
        - Se resultado for false, executa reject().
        */

        /*
        - new Promise(): cria uma promessa.
        - resolve: função chamada quando a operação é concluída com sucesso.
        - reject: função chamada quando ocorre uma falha.
        - resultado: variável que determina se a operação terá sucesso ou falha.
        - tempo: determina o tempo de espera (3 segundos).
        */
    })
    return p
}

numero.innerHTML = "Esperando..."

