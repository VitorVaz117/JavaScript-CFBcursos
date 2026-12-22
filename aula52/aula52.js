const caixa=document.querySelector("#caixa")

let cursos=["HTML","CSS","JS"]

cursos.push("C++")//push: adiciona no final
cursos.push("Python")
cursos.unshift("C#")//unshift: adiciona no começo

cursos.map((el)=>{
    let p=document.createElement("p")
    p.innerHTML=el
    caixa.appendChild(p)
})

console.log(cursos);


