const cursos=[...document.querySelectorAll(".curso")]
// querySelectorAll(".curso") retorna todos os elementos da classe curso
// Com o operador Spread (...), transforma o NodeList em um Array de elementos.

cursos.map((el)=>{// Percorre o array cursos, acessando cada elemento.

    el.addEventListener("click",(evt)=>{// Adiciona um evento de clique a cada elemento.

        const el=evt.target//el recebe o elemento que foi clicado

        el.classList.add("destaque")//adiciona a classe destaque ao elemento clicado

        console.log(el.innerHTML + " foi clicado")
    })
})


























