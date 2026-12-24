const pessoa={//Objeto literal chamado pessoa
    //Ele possui quatro propriedades: nome, canal, curso, aulas
    nome:"Bruno",
    canal:"CFB Cursos",
    curso:"Javascript",
    aulas:{//A propriedade aulas é outro objeto dentro de pessoa, ou seja, um objeto aninhado.
        aula01:"Introdução",
        aula02:"Variaveis",
        aula03:"Condicional"
    }
}

console.log(pessoa)//Exibe o objeto JavaScript.
/*
const s_json_pessoa=JSON.stringify(pessoa)//Objeto JavaScript para String JSON.

console.log(s_json_pessoa)//Exibe uma string no formato JSON.
*/

const string_pessoa='{"nome":"Bruno","canal":"CFB Cursos","curso":"Javascript","aulas":{"aula01":"Introdução","aula02":"Variaveis","aula03":"Condicional"}}'

const o_json_pessoa=JSON.parse(string_pessoa)//String JSON para Objeto JavaScript.

console.log(o_json_pessoa)//Exibe um Objeto JavaScript.


