//const caixaCursos=document.querySelector("#caixaCursos")
//const btn_c=[...document.querySelectorAll(".curso")]
//const c1_2=document.querySelector("#c1_2")
const cursos=["HTML","CSS","JS","PHP","React","MySQL","ReactNative"]
const btnCursoSelecionado=document.getElementById("btnCursoSelecionado")

cursos.map((el, chave) => {
    const novoElemento = document.createElement("div")
    novoElemento.setAttribute("id", "c" + chave)
    novoElemento.setAttribute("class", "curso c1")
    novoElemento.innerHTML = el

    const comandos = document.createElement("div")
    comandos.setAttribute("class", "comandos")

    const rb = document.createElement("input")
    rb.setAttribute("type", "radio")
    rb.setAttribute("name", "rb_curso")

    comandos.appendChild(rb)

    novoElemento.appendChild(comandos)

    caixaCursos.appendChild(novoElemento)
})

btnCursoSelecionado.addEventListener("click",(evt)=>{
    const todosRadios=[...document.querySelectorAll("input[type=radio")]
    
    //console.log(todosRadios)

    let radioSelecionado=todosRadios.filter((ele)=>{
        return ele.checked//retorna o elemento que estiver checked
    })
     
    radioSelecionado=radioSelecionado[0]//radioSelecionado agora tem somente o radio selecionado
    
    const cursoSelecionado=radioSelecionado.parentNode.parentNode.firstChild.textContent //ANEXO A

    console.log(todosRadios)
    console.log(radioSelecionado)
    console.log(cursoSelecionado)
})








