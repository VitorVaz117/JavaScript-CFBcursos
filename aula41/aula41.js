const caixa1=document.querySelector("#caixa1")
const btn_c=[...document.querySelectorAll(".curso")]

//Adicionando dinamicamente os cursos
const cursos=["HTML","CSS","JS","PHP","React","MySQL","ReactNative"]

//Percore os cursos e cria uma div, um id e uma classe pra cada um
cursos.map((el, indice)=>{
    const novoElemento=document.createElement("div")
    novoElemento.setAttribute("id","c" + indice) //id = c1, c2, c3 ...
    novoElemento.setAttribute("class","curso c1")
    novoElemento.innerHTML=el
    
    // Criando o ícone
    const icone = document.createElement("i")//Cria uma nova tag <i>.
    icone.setAttribute("class", "fa-regular fa-trash-can") //<i class="fa-regular fa-trash-can"></i>

    novoElemento.appendChild(icone)// Adicionando o ícone à div

    // Evento de clique no ícone
    icone.addEventListener("click", (evt) => {
        caixa1.removeChild(novoElemento)
        console.log("icone removido: " + el) //el contém o nome do curso atual.
    })

    caixa1.appendChild(novoElemento)
})











