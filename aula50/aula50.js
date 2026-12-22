const p_array = document.querySelector("#array")
const btnReduzir = document.querySelector("#btnReduzir")
const resultado = document.querySelector("#resultado")

const elementos_array = [1, 2, 3, 4, 5]
let ant = []
let atu = []

p_array.innerHTML = "[" + elementos_array + "]"

btnReduzir.addEventListener("click", (evt) => {
    resultado.innerHTML = elementos_array.reduce((anterior, atual, pos) => {
        ant.push(anterior)
        atu.push(atual)
        return atual + anterior
        //Momento 1: anterior 1 + atual 2 = 3
        //Momento 2: anterior 3 + atual 3 = 6
        //Momento 3: anterior 6 + atual 4 = 10
        //Momento 4: anterior 10 + atual 5 = 15

        //No código, não informq um valor inicial para o acumulador. Por isso, o JavaScript utiliza o primeiro elemento do array como valor inicial de anterior.
    })
    resultado.innerHTML += "<br/>V.anterior " + ant + "<br/>V.atual " + atu
})



