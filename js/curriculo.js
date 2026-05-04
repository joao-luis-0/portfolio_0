// Array que guarda as formações acadêmicas
// Cada item do array é um objeto com título e instituição
let formacoes = [
{
    titulo: "Desenvolvimento de Software Multiplataforma",
    instituicao: "Fatec São José dos Campos (2025 - 2028)"
},
{
    titulo: "Ensino Médio Técnico em Desenvolvimento de Sistemas",
    instituicao: "ETEC Ilza Nascimento Pintus (Concluído em 2024)"
}
]


// Array que guarda as experiências profissionais
// Cada experiência é um objeto com cargo, empresa, período e descrição
let experiencias = [
{
    cargo: "Estágio em TI",
    empresa: "Recovale Assessoria Educacional",
    periodo: "fev/2026 - Atual",
    descricao: "Atuação no Laboratório de Informática, responsável por prestar suporte aos alunos em dúvidas pertinentes à área, assegurando a continuidade e eficiência do processo de aprendizagem. Responsável pela gestão completa do sistema de transmissão das aulas online do curso preparatório, incluindo configuração, acompanhamento técnico e resolução de eventuais falhas."
},
{
    cargo: "Jovem Aprendiz em TI",
    empresa: "Jacareí Transporte Urbano (JTU)",
    periodo: "mar/2025 a jul/2025",
    descricao: "Atuação no setor de Tecnologia da Informação, responsável por prestar suporte técnico em demandas relacionadas à área de TI, assegurando a continuidade dos processos operacionais e garantindo maior eficiência na execução das atividades específicas de cada setor."
}
]


//carregar experiências salvas no navegador (localStorage)

// tenta pegar os dados salvos com a chave "experiencias"
let dadosExp = localStorage.getItem("experiencias")

// se existirem dados salvos
if(dadosExp){

    // converte o texto JSON para objeto novamente
    experiencias = JSON.parse(dadosExp)

}


//carregar formações salvas no navegador

let dadosFormacoes = localStorage.getItem("formacoes")

if(dadosFormacoes){

    // converte o JSON salvo para array novamente
    formacoes = JSON.parse(dadosFormacoes)

}



//Função para mostrar as formações na página
function renderFormacoes(){

    // pega o elemento HTML onde as formações serão exibidas
    const lista = document.getElementById("lista-formacao")

    // se a página não tiver esse elemento, a função para
    if(!lista) return

    // limpa o conteúdo atual da lista
    lista.innerHTML = ""

    // percorre cada formação do array
    formacoes.forEach(f => {

        // adiciona o HTML da formação na página
        lista.innerHTML += `
        <div class="formacao-item">
            <h3>${f.titulo}</h3>
            <p class="data">${f.instituicao}</p>
        </div>
        `
    })
}



//Função para mostrar as experiências na página
function renderExperiencias(){

    // pega o elemento HTML onde as experiências serão exibidas
    const lista = document.getElementById("lista-experiencia")

    // se o elemento não existir na página, interrompe a função
    if(!lista) return

    // limpa a lista antes de renderizar novamente
    lista.innerHTML = ""

    // percorre todas as experiências
    experiencias.forEach(e => {

        // cria o HTML de cada experiência
        lista.innerHTML += `
        <div class="experiencia-item">
            <h3>${e.cargo}</h3>
            <p class="data">${e.empresa} — ${e.periodo}</p>
            <p>${e.descricao}</p>
        </div>
        `
    })
}



//executa as funções quando a página abrir

// mostra as formações
renderFormacoes()

// mostra as experiências
renderExperiencias()



// formulário para adicionar experiência

// pega o formulário no HTML
const formExp = document.getElementById("form-experiencia")

// verifica se o formulário existe na página
if(formExp){

// adiciona um evento quando o formulário for enviado
formExp.addEventListener("submit", function(e){

// impede o comportamento padrão do formulário (recarregar a página)
e.preventDefault()


// cria um objeto com os dados digitados no formulário
let novaExp = {

cargo: document.getElementById("cargo").value,
empresa: document.getElementById("empresa").value,
periodo: document.getElementById("periodo").value,
descricao: document.getElementById("descricao").value

}


// adiciona a nova experiência no array
experiencias.push(novaExp)


// salva o array atualizado no localStorage
localStorage.setItem("experiencias", JSON.stringify(experiencias))


// mostra mensagem de confirmação
alert("Experiência adicionada!")


// limpa o formulário
formExp.reset()


// atualiza a lista de experiências na tela
renderExperiencias()

})

}




//formulário para adicionar formação

// pega o formulário de formação
const formFormacao = document.getElementById("form-formacao")

// verifica se ele existe na página
if(formFormacao){

// adiciona evento de envio
formFormacao.addEventListener("submit", function(e){

// impede recarregar a página
e.preventDefault()


// cria um objeto com os dados da formação
let novaFormacao = {

titulo: document.getElementById("titulo-formacao").value,
instituicao: document.getElementById("instituicao-formacao").value

}


// adiciona a nova formação no array
formacoes.push(novaFormacao)


// salva no localStorage
localStorage.setItem("formacoes", JSON.stringify(formacoes))


// alerta de confirmação
alert("Formação adicionada!")


// limpa o formulário
formFormacao.reset()


// atualiza a lista na tela
renderFormacoes()

})

}