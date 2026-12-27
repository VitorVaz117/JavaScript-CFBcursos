//2. Arquivo do cliente

//É responsável por fazer uma requisição ao servidor, receber os dados e utilizá-los.

//É nesse arquivo que provavelmente você utilizará o fetch().

const endpoint = "http://localhost:8080/"
//endpoint - Armazena o endereço do servidor que receberá a requisição.
//Nesse exercício, o endpoint é o endereço que você utiliza para acessar o servidor e obter uma resposta.

fetch(endpoint)
//Realiza uma requisição HTTP ao servidor.
//O fetch() retorna uma Promise, que será resolvida quando a resposta HTTP estiver disponível.

.then(res=>res.json())
//Primeiro then()
//res.json() Conteúdo convertido para objeto JavaScript

.then(dados=>{
    console.log(dados)
})
//Segundo then()
//Recebe o conteúdo convertido para texto e exibe no console.

