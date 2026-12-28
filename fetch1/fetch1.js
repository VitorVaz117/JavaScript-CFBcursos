const caixa = document.getElementById("caixa")
const btn_buscar = document.getElementById("btn_buscar")

let a_usuarios = []

const buscarUsuarios = () => {
    caixa.innerHTML = ""//Se clicar no botão 2x, os nomes nao serão duplicados.
    
    fetch("https://jsonplaceholder.typicode.com/users?utm_source=chatgpt.com")
        .then(res => res.json()) // Lê o corpo da resposta e converte o JSON em um objeto ou array JavaScript.
        .then(ret => {
            a_usuarios = ret
            //console.log(a_usuarios)
            
            a_usuarios.forEach((el) => {
                //console.log("Nome: " + el.name)
                caixa.innerHTML += el.name + "<br>"
            })
        })

    // 1. Realizar a requisição utilizando fetch()

    // 2. Receber a resposta utilizando .then()

    // 3. Converter a resposta utilizando .json() 

    // 4. Receber os dados dos usuários 

    // 5. Percorrer os usuários e exibir seus nomes na div

}

btn_buscar.addEventListener("click", buscarUsuarios)



