//2. Arquivo do cliente
//É responsável por fazer uma requisição ao servidor, receber os dados e utilizá-los.
//É nesse arquivo que provavelmente você utilizará o fetch().

const p_temp = document.getElementById("p_temp")
const p_nivel = document.getElementById("p_nivel")
const p_press = document.getElementById("p_press")

const obterDados = () => {
    const endpoint = "http://localhost:8080/"
    //endpoint - Armazena o endereço do servidor que receberá a requisição.
    //Nesse exercício, o endpoint é o endereço que você utiliza para acessar o servidor e obter uma resposta.

    fetch(endpoint)
        //Realiza uma requisição HTTP ao servidor.
        //O fetch() retorna uma Promise, que será resolvida quando a resposta HTTP estiver disponível.

        .then(res => res.json())
        //Primeiro then()
        //res.json() Conteúdo convertido para objeto JavaScript

        .then(dados => {
            console.log(dados)//Recebe o conteúdo convertido para obj. js e exibe no console.
            p_temp.innerHTML = "Temperatura: " + dados.temperatura
            p_nivel.innerHTML = "Nivel: " + dados.nivel
            p_press.innerHTML = "Pressão: " + dados.pressao
        })
}

let intervalo=setInterval(obterDados,3000)//Busca os dados da API acada 3 segundos




