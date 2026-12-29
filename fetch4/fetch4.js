//Exercício 2 — POST: cadastrar um novo usuário
//ESSE CODIGO APENAS SIMULA O CADASTRO EM UM SERVIDOR, OU SEJA, NÃO ARMAZENA PERMANENTE
const caixa = document.getElementById("caixa")
const btn_cadastrar = document.getElementById("btn_cadastrar")
const txt_nome = document.getElementById("txt_nome")
const txt_email = document.getElementById("txt_email")
const resultado = document.getElementById("resultado")

//cadastrarUsuario é uma função assincrona
const cadastrarUsuario = async () => {
    console.log("clicou")

    try {

        const endpoint = "https://jsonplaceholder.typicode.com/users"

        //.trim() impede que alguém preencha o campo apenas com espaços.
        if (txt_nome.value.trim() != "" && txt_email.value.trim() !="") {
            //Enviando os dados para à API
            const res = await fetch(endpoint, {
                method: "POST",//POST retorna um objeto representando o usuário cadastrado, não um array de usuários.
                headers: {
                    "Content-Type": "application/json"//informar ao servidor o formato dos dados enviados
                },
                body: JSON.stringify({//JSON.stringify() converte um objeto JavaScript em uma string no formato JSON.
                    name: txt_nome.value,
                    email: txt_email.value
                })
            })

            //Se o servidor retornar um status HTTP de erro, você já interrompe o fluxo antes de tentar processar o coneúdo.
            if (res.ok == false) {
                throw new Error(`Erro HTTP: ${res.status}`)
            }

            const ret = await res.json()//.json(): converte o conteúdo em JSON em um objeto ou array Javascript
            console.log(ret)//objeto

            resultado.innerHTML = `
            <p>Usuário cadastrado!</p>
            <p>Nome: ${ret.name}</p>
            <p>E-mail: ${ret.email}</p>
            <p>ID: ${ret.id}</p>`

            txt_nome.value = ""
            txt_email.value =""
        } else {
            alert("Você tem que preencher os dois campos!")
        }

    } catch (erro) {
        console.log("Erro:", erro)
        resultado.innerHTML = "Não foi possível enviar o usuário."
    }

    finally {
        //Executa independentemente do resultado   
    }

}

btn_cadastrar.addEventListener("click", cadastrarUsuario)


