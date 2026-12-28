const caixa = document.getElementById("caixa")
const btn_buscar = document.getElementById("btn_buscar")

let a_usuarios = []

const buscarUsuarios = () => {
    caixa.innerHTML = ""//Se clicar no botão 2x, os nomes nao serão duplicados.
    
    //Primeiro .then(): recebe a resposta HTTP e converte o conteúdo JSON.
    //Segundo .then(): recebe os dados já convertidos e trabalha com eles.
    fetch("https://jsonplaceholder.typicode.com/users")
        .then(res => res.json()) 
        .then(ret => {
            a_usuarios = ret
            console.log(a_usuarios)
            
            a_usuarios.forEach((el) => {
                const novoUsuario=document.createElement("div")
                novoUsuario.setAttribute("class","caixaUsuario")

                novoUsuario.innerHTML = `
                <div class="nomeUsuario">${el.name}</div>
                <div class="emailUsuario">Email: ${el.email}</div>
                <div class="separador"></div>
                <div>Cidade: ${el.address.city}</div>
                `
                caixa.appendChild(novoUsuario)
            })
        })
}

btn_buscar.addEventListener("click", buscarUsuarios)


/* 
Regras

. Utilize async e await.x
. Utilize try e catch.x
. Utilize response.ok para verificar se a requisição foi bem-sucedida.

*/
