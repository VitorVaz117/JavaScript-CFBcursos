const dc1=document.getElementById("c1")//A variavel dc1 recebe o elemento HTML que possui o id="c1"
const dc2=document.getElementById("c2")
const dc3=document.getElementById("c3")
const dc4=document.getElementById("c4")
const dc5=document.getElementById("c5")
const dc6=document.getElementById("c6")

const arrayElementos=[dc1,dc2,dc3,dc4,dc5,dc6]
// A var arrayElementos recebe um array contendo os seis elementos HTML

arrayElementos.map((e)=>{
    console.log(e)
    // Imprime cada elemento HTML armazenado no array.
})






