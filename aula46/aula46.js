//const caixaCursos=document.querySelector("#caixaCursos")
//const btn_c=[...document.querySelectorAll(".curso")]
//const c1_2=document.querySelector("#c1_2")
const cursos = ["HTML", "CSS", "JS", "PHP", "React", "MySQL", "ReactNative"]
const btnCursoSelecionado = document.getElementById("btnCursoSelecionado")
const btnRemoverCurso = document.getElementById("btnRemoverCurso")
const btnAdicionarNovoCursoAntes = document.getElementById("btnAdicionarNovoCursoAntes")
const btnAdicionarNovoCursoDepois = document.getElementById("btnAdicionarNovoCursoDepois")
const nomeCurso = document.getElementById("nomeCurso")

let indice = 0

const tirarSelecao=()=>{
    const cursosSelecionados=[...document.querySelectorAll(".selecionado")]
    cursosSelecionados.map((el)=>{
        el.classList.remove("selecionado")
    })
}

const criarNovoCurso = (curso) => {
    const novoElemento = document.createElement("div")
    novoElemento.setAttribute("id", "c" + indice)
    novoElemento.setAttribute("class", "curso c1")
    novoElemento.innerHTML = curso

    //Adiciona ao elemento criado um evento de clique
    novoElemento.addEventListener("click",(evt)=>{
        tirarSelecao()//tira a selecao de todos antes de selecionar
        evt.target.classList.toggle("selecionado")
        //evt.target: serve para identificar exatamente qual elemento HTML disparou um evento
        //.classList.toggle: para adicionar ou remover uma classe CSS de um elemento HTML, funcionando como um interruptor.
    })

    return novoElemento
}

cursos.map((el, chave) => {
    const novoElemento = criarNovoCurso(el)
    caixaCursos.appendChild(novoElemento)
    indice++
})

const cursoSelecionado = () => {
    const cursosSelecionados=[...document.querySelectorAll(".selecionado")]
    return cursosSelecionados[0]
}

btnCursoSelecionado.addEventListener("click", (evt) => {
    const cs = cursoSelecionado()
    if (cs != undefined) {
        alert("Curso selecionado " + cursoSelecionado().innerHTML)
    } else {
        alert("Selecione um curso, animal!")
    }
})

btnRemoverCurso.addEventListener("click", (evt) => {
    const cs = cursoSelecionado()
    if (cs != undefined) {
        cs.remove()
    } else {
        alert("Selecione um curso, animal!")
    }
})

btnAdicionarNovoCursoAntes.addEventListener("click", (evt) => {
    const cs = cursoSelecionado()
    if (cs != undefined) {
        if (nomeCurso.value != "") {
            const novoCurso = criarNovoCurso(nomeCurso.value)
            caixaCursos.insertBefore(novoCurso, cs)//insere o novo curso antes do curso selecionado
        } else {
            alert("Digite o nome do curso, animal!")
        }
    } else {
        alert("Selecione um curso, animal!")
    }
})

btnAdicionarNovoCursoDepois.addEventListener("click", (evt) => {
    const cs = cursoSelecionado()
    if (cs != undefined) {
        if (nomeCurso.value != "") {
            const novoCurso = criarNovoCurso(nomeCurso.value)
            caixaCursos.insertBefore(novoCurso, cs.nextSibling)//insere o novo curso antes do proximo irmao (o que da o efeito de ter adicionado depois do curso selecionado)
        } else {
            alert("Digite o nome do curso, animal!")
        }

    } else {
        alert("Selecione um curso, animal!")
    }
})








