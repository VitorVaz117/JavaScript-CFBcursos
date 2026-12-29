/* 
Adicione um indicador de carregamento.

Quando clicar no botão:
1. O texto do botão deve mudar para Carregando....
2. O botão deve ficar desabilitado.
3. Quando a requisição terminar, o texto deve voltar para Buscar usuários.
4. O botão deve ser habilitado novamente, mesmo se ocorrer um erro.
*/

const caixa = document.getElementById("caixa")
const btn_buscar = document.getElementById("btn_buscar")

let a_usuarios = []

//buscarUsuarios é uma função assincrona
const buscarUsuarios = async () => {

     //Ao iniciar o carregamento
    btn_buscar.innerHTML="Carregando..."
    btn_buscar.disabled = true

    try {
        
        const res = await fetch("https://jsonplaceholder.typicode.com/users")//fetch() realiza uma requisiçaõ HTTP. O retorno é uma Promise.

        //Se o servidor retornar um status HTTP de erro, você já interrompe o fluxo antes de tentar processar o conteúdo.
        if (res.ok == false) {
            throw new Error(`Erro HTTP: ${res.status}`)
        }

        const ret = await res.json()//.json(): converte o conteúdo em JSON em um objeto ou array Javascript
        //console.log(ret)//array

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
                `
            caixa.appendChild(novoUsuario)
        })

    } catch (erro) {
        console.log("Erro:", erro)
        caixa.innerHTML = "Não foi possível carregar os usuários."
    }

    finally{
        //Executa independentemente do resultado
        btn_buscar.innerHTML="Buscar usuários"
        btn_buscar.disabled = false
    }
}

btn_buscar.addEventListener("click", buscarUsuarios)


