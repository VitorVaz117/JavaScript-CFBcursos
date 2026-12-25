const btn_alert = document.getElementById("btn_alert")
const btn_confirm = document.getElementById("btn_confirm")
const btn_prompt = document.getElementById("btn_prompt")

btn_alert.addEventListener("click", (evt) => {
    alert("Óla, como você está!")
})

btn_confirm.addEventListener("click", (evt) => {
    const ret = confirm("Você está aprendendo muito?")//retorna true / false
})

btn_prompt.addEventListener("click", (evt) => {
    const nome = prompt("Digite seu nome")
    console.log(nome)
})

