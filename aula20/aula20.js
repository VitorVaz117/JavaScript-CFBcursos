function mudarTexto(){
    let d1=document.getElementById("d1")//localiza o elemento que possui o ID d1 no HTML
    let d2=document.getElementById("d2")
    let d3=document.getElementById("d3")
    d1.innerHTML="CFB Cursos" //Altera o conteúdo HTML interno do elemento d1 para o texto "CFB Cursos"
    d2.innerHTML="CFB Cursos"
    d3.innerHTML="CFB Cursos"
}

function voltarTexto(){
    d1.innerHTML="Bruno"
    d2.innerHTML="CFB Cursos"
    d3.innerHTML="Novo Curso JS"
}



