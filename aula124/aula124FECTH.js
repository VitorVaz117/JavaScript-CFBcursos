// 1. Código do cliente (navegador)

const p_temp = document.getElementById("p_temp")
const p_nivel = document.getElementById("p_nivel")
const p_press = document.getElementById("p_press")
const btn_texto = document.getElementById("btn_texto")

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

//let intervalo=setInterval(obterDados,3000)//Busca os dados da API acada 3 segundos

//Objeto dados que será enviado ao servidor.
let dados = {
    nome: "Bruno",
    canal: "CFBCursos",
    curso: "JS"
}

let cabecalho = {
    method: "POST",
    body: JSON.stringify(dados)//Converte o objeto js em uma string no formato JSON.
     
    //- method: "POST": informa que a requisição utilizará o método POST.
    //-body: define o conteúdo que será enviado ao servidor.
}

const gravarDados = () => {
    const endpoint = "http://localhost:8080/"
        fetch(endpoint,cabecalho)
            .then(res => res.json())
            .then(ret => {
                console.log(ret)
            })
}

btn_texto.addEventListener("click",(evt)=>{
    gravarDados()
})

