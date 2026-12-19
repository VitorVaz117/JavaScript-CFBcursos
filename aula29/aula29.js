function aluno(nome, nota){
    this.nome=nome//this.nome é uma variavel da funcao aluno que recebe o parametro nome
    this.nota=nota

    this.dados_anonimo=function(){
        setTimeout(function(){ 
            console.log(this.nome) 
            console.log(this.nota) 
        },1000)//delay de 1seg para chamar a funcao anonima
    }

    this.dados_arrow=function(){
        setTimeout(()=>{ //Por ser arrow function consegue pegar os valores passados e mostrar na tela
            console.log(this.nome) 
            console.log(this.nota) 
        },1000)//delay de 1seg para chamar a funcao anonima
    }
}

const al1=new aluno("Bruno", 10)
al1.dados_anonimo()
al1.dados_arrow()


