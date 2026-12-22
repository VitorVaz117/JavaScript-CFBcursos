const p_array = document.querySelector("#array")
const btnVerificar = document.querySelector("#btnVerificar")
const resultado = document.querySelector("#resultado")

const elementos_array = [16,12,10,17,15,13,18]
p_array.innerHTML = "[" + elementos_array + "]"

btnVerificar.addEventListener("click", (evt) => {
    
    //Verifica sem pelo menos UM item do array é > ou = a 18
    const ret = elementos_array.some((el, i) => {
        return el >= 18
    })

    if(ret){
        resultado.innerHTML = "Array em conformidade"
    }else{
        resultado.innerHTML = "Array não conforme"
    }

    console.log(ret);
})



