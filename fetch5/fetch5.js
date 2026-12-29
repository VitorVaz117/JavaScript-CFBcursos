//Exercício 3 — PUT — atualizar os dados de um usuário existente.

const caixa = document.getElementById("caixa")
const btn_buscar = document.getElementById("btn_buscar")
const f_id = document.getElementById("f_id")
const f_nome = document.getElementById("f_nome")
const f_email = document.getElementById("f_email")
const f_cidade = document.getElementById("f_cidade")
const btn_cadastrar = document.getElementById("btn_cadastrar")
const resultado = document.getElementById("resultado")

const endpoint = "https://jsonplaceholder.typicode.com/users"

let a_usuarios = []

const buscarUsuario = async () => {
    /*
    if(camposPreenchidos()){
        //console.log("1")
    }else{
        //console.log("2")
    }

    console.log("clicou")
    console.log(estado)
    */

    try {

        if (f_id.value.trim() != "") {

            const res = await fetch("https://jsonplaceholder.typicode.com/users")//fetch() realiza uma requisiçaõ HTTP. O retorno é uma Promise.

            //Se o servidor retornar um status HTTP de erro, você já interrompe o fluxo antes de tentar processar o conteúdo.
            if (res.ok == false) {
                throw new Error(`Erro HTTP: ${res.status}`)
            }

            const ret = await res.json()//.json(): converte o conteúdo em JSON em um objeto ou array Javascript
            //console.log(ret)//array

            a_usuarios = ret
            var id_digitado = Number(f_id.value)
            var a_pos = id_digitado - 1 
            console.log("id_digitado: " + id_digitado)
            console.log(`Array usuario` + "[" + a_pos + "]")
            console.log("Nome: " + a_usuarios[a_pos].name)
            console.log("Email: " + a_usuarios[a_pos].email)
            console.log("Cidade: " + a_usuarios[a_pos].address.city)

            f_nome.value = a_usuarios[a_pos].name
            f_email.value = a_usuarios[a_pos].email
            f_cidade.value = a_usuarios[a_pos].address.city
        } else {
            alert("informe o id!")
        }

    } catch (erro) {
        console.log("Erro:", erro)
        resultado.innerHTML = "Não foi possível enviar o usuário."
    }

    finally {
        //Executa independentemente do resultado   
        console.log("Busca finalizada")
    }
}

btn_buscar.addEventListener("click", buscarUsuario)


