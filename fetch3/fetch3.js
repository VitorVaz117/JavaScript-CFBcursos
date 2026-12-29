/* 
Regras

. Utilize async e await.
. Utilize try e catch.
. Utilize response.ok para verificar se a requisição foi bem-sucedida.

*/

const caixa = document.getElementById("caixa")
const btn_buscar = document.getElementById("btn_buscar")

//buscarUsuarios é uma função assincrona
const buscarUsuarios = async () => {
    try {
        const res = await fetch("https://jsonplaceholder.typicode.com/users")//fetch() realiza uma requisiçaõ HTTP. O retorno é uma Promise.
        const ret = await res.json()//.json(): converte o conteúdo em JSON em um objeto ou array Javascript
        //console.log(ret)//array

        if (!res.ok) {//Quando a propriedade ok retorna false é pq ocorreu um erro
            throw new Error("Erro na requisição")
        }

        caixa.innerHTML = ""//Se clicar no botão 2x, os nomes nao serão duplicados.
        a_usuarios = ret
        //console.log(a_usuarios)

        a_usuarios.forEach((el) => {
            const novoUsuario = document.createElement("div")
            novoUsuario.setAttribute("class", "caixaUsuario")

            novoUsuario.innerHTML = `
                <div class="nomeUsuario">${el.name}</div>
                <div class="emailUsuario">Email: ${el.email}</div>
                <div class="separador"></div>
                <div>Cidade: ${el.address.city}</div>
                `
            caixa.appendChild(novoUsuario)
        })

    } catch (erro) {
        console.log("Erro:", erro)
    }
}

btn_buscar.addEventListener("click", buscarUsuarios)


