// São funções que não possuem um nome associado à sua declaração.
// Podem ser atribuídas a variáveis ou utilizadas diretamente em expressões.

//TADA VEZ QUE FALARMOS DE CONSTRUTOR OU CLASSE É NECESSÁRIO O OPERADOR NEW

const f=new Function("v1","v2","return v1+v2")//Função Construtor (e tmb Função Anônima)

console.log(f(20,5));

