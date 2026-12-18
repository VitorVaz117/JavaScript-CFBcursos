let n=0
let max=1000
let pares=0

for(let i=n;i<max;i++){
    if(i%2!=0){//impar
        continue //se é impar saí do laço, logo não conta como par
    }
    pares++
}

console.log("Quantidade de pares: " + pares)
console.log("Fim do programa")



