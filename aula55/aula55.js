const caixa=document.querySelector("#caixa")

//A coleção SET não permite entrada duplicada de elementos

let musicas=new Set(["musica1","musica boa","musica10"])

musicas.add("musica muito legal")
musicas.add("musica1")
musicas.add("musica1")
musicas.add("musica10")

//Em um array tradicional teriamos 7 elementos. Porém, só temos 4

console.log(musicas);

//Percorrento os elementos da coleção
musicas.forEach((el)=>{
    caixa.innerHTML+=el +"<br/>"
})




