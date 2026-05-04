// Função que mostra uma saudação de acordo com o horário do usuário
function mostrarSaudacao() {

    // Cria um objeto com a data e hora atual
    const agora = new Date();

    // Pega somente a hora atual (0 até 23)
    const hora = agora.getHours();

    // Variável que vai guardar a mensagem de saudação
    let mensagem = "";

    // Se a hora for entre 5h e 11h59
    if (hora >= 5 && hora < 12) {
        mensagem = "Bom dia ☀️";
    } 
    
    // Se for entre 12h e 17h59
    else if (hora >= 12 && hora < 18) {
        mensagem = "Boa tarde 🌤️";
    } 
    
    // Caso contrário (noite / madrugada)
    else {
        mensagem = "Boa noite 🌙";
    }

    // Coloca a mensagem dentro do elemento HTML que tem id "saudacao"
    document.getElementById("saudacao").textContent = mensagem;
}

// Quando a página carregar, executa a função de saudação
window.onload = mostrarSaudacao;



// Função para filtrar os projetos por categoria
function filtrarProjetos(){

    // Pega o valor selecionado no select de filtro
    let filtro = document.getElementById("filtro").value

    // Seleciona todos os elementos que possuem a classe "projeto-card"
    let projetos = document.querySelectorAll(".projeto-card")

    // Percorre todos os projetos encontrados
    projetos.forEach(function(projeto){

        // Pega a categoria do projeto armazenada no atributo data-categoria
        let categoria = projeto.getAttribute("data-categoria")

        // Se o filtro for "todos", mostra todos os projetos
        if(filtro === "todos"){
            projeto.style.display = "block"
        }

        // Se o filtro for igual à categoria do projeto
        else if(filtro === categoria){
            projeto.style.display = "block"
        }

        // Caso não seja da categoria escolhida, esconde o projeto
        else{
            projeto.style.display = "none"
        }

    })

}



// Função para acessar a área de administrador
function acessarAdmin(){

// Pede uma senha usando um prompt
let senha = prompt("Digite a senha de administrador")

// Se a senha digitada for 1234
if(senha === "1234"){

// Mostra o formulário de administração
document.getElementById("form-admin").style.display = "block"

}
else{

// Caso a senha esteja errada
alert("Acesso negado")

}

}



// Função para adicionar um novo projeto no portfólio
function adicionarProjeto(){

// Pega os valores digitados no formulário
let titulo = document.getElementById("tituloProjeto").value
let descricao = document.getElementById("descricaoProjeto").value
let tecnologias = document.getElementById("tecnologiasProjeto").value
let link = document.getElementById("linkProjeto").value
let categoria = document.getElementById("categoriaProjeto").value

// Pega o container onde os projetos estão listados
let lista = document.getElementById("listaProjetos")

// Adiciona um novo projeto no HTML usando template string
lista.innerHTML += `
<div class="projeto-card" data-categoria="${categoria}">
<h3>${titulo}</h3>
<p>${descricao}</p>
<p>Tecnologias: ${tecnologias}</p>
<a href="${link}" target="_blank" class="btn-projeto">Ver no GitHub</a>
</div>
`

}