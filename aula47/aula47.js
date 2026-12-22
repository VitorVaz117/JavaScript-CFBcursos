const p_array = document.querySelector("#array")
const txt_pesquisar = document.querySelector("#txt_pesquisar")
const btnPesquisar = document.querySelector("#btnPesquisar")
const resultado = document.querySelector("#resultado")

const elementos_array = [10, 5, 8, 2, 9, 15, 20]
p_array.innerHTML = "[" + elementos_array + "]"

btnPesquisar.addEventListener("click", (evt) => {
    const ret = elementos_array.find((e,i) => {
        if (e == txt_pesquisar.value) {//Se igual o valor digitado
            resultado.innerHTML = "Valor pesquisado " + e + " na posição " + i
            return e //faz o find() retornar o primeiro elemento encontrado que satisfaça a condição.
        }
    })

    if (ret == undefined) {
        resultado.innerHTML = "Valor não encontrado!"
    }
})



