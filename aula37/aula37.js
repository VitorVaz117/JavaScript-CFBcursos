const caixa1=document.querySelector("#caixa1")
// A constante caixa1 recebe o elemento que possui o id="caixa1".

const cursos=[...document.querySelectorAll(".curso")]
// Retorna todos os elementos com a classe curso.
// O Spread (...) transforma o NodeList em um Array.

caixa1.addEventListener("click",(evt)=>{
    // Adiciona um evento de clique ao elemento caixa1.
    console.log("clicou")
})

// --- Ao clicar em caixa1 nao propaga o evento --- 
cursos.map((el)=>{// Percorre o array cursos.
    el.addEventListener("click",(evt)=>{// Adiciona um evento de clique a cada elemento curso.
        evt.stopPropagation()
        // Impede que o evento de clique continue se propagando
        // para os elementos ancestrais.
    })
})


