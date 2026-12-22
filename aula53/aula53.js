const btn_soma = document.querySelector("#btn_soma")
const btn_subtracao = document.querySelector("#btn_subtracao")
const btn_multiplicacao = document.querySelector("#btn_multiplicacao")
const btn_divsao = document.querySelector("#btn_divsao")
const res = document.querySelector("#res")

//Array chamado op que armazena funções anonimas, onde cada uma é responsavel por uma operação
const op = [
    () => {
        
        const val = [//Array val  
            //Busca os elementos HTML pelos IDs valor1 e valor2 e captura seus valores.
            document.getElementById("valor1").value, 
            document.getElementById("valor2").value
        ]
        res.value = Number(val[0]) + Number(val[1])
        //res.value: coloca o resultado no campo indicado pela variável res.
    },
    () => {
        const val = [ 
            document.getElementById("valor1").value, 
            document.getElementById("valor2").value
        ]
        res.value = Number(val[0]) - Number(val[1])
    },
    () => {
        const val = [ 
            document.getElementById("valor1").value, 
            document.getElementById("valor2").value
        ]
        res.value = Number(val[0]) * Number(val[1])
    },
    () => {
        const val = [ 
            document.getElementById("valor1").value, 
            document.getElementById("valor2").value
        ]
        res.value = Number(val[0]) / Number(val[1])
    }
]

btn_soma.addEventListener("click",op[0])
btn_subtracao.addEventListener("click",op[1])
btn_multiplicacao.addEventListener("click",op[2])
btn_divsao.addEventListener("click",op[3])

