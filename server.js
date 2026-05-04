const fastify = require('fastify')({ logger: true })
const fs = require('fs')
const path = require('path')

// Permite o frontend acessar a API (CORS)
fastify.register(require('@fastify/cors'), { origin: '*' })

// Caminho do banco de dados
const DB_PATH = path.join(__dirname, 'db.json')

// Função para ler o banco
function lerDB() {
  const dados = fs.readFileSync(DB_PATH, 'utf-8')
  return JSON.parse(dados)
}

// Função para salvar no banco
function salvarDB(dados) {
  fs.writeFileSync(DB_PATH, JSON.stringify(dados, null, 2))
}

// Função para gerar novo ID
function novoId(lista) {
  if (lista.length === 0) return 1
  return Math.max(...lista.map(item => item.id)) + 1
}


// ==================== FORMAÇÕES ====================

// GET - buscar todas as formações
fastify.get('/formacoes', async (req, reply) => {
  const db = lerDB()
  return db.formacoes
})

// GET - buscar formação por ID
fastify.get('/formacoes/:id', async (req, reply) => {
  const db = lerDB()
  const formacao = db.formacoes.find(f => f.id === parseInt(req.params.id))
  if (!formacao) return reply.code(404).send({ erro: 'Formação não encontrada' })
  return formacao
})

// POST - adicionar nova formação
fastify.post('/formacoes', async (req, reply) => {
  const db = lerDB()
  const novaFormacao = {
    id: novoId(db.formacoes),
    titulo: req.body.titulo,
    instituicao: req.body.instituicao
  }
  db.formacoes.push(novaFormacao)
  salvarDB(db)
  return reply.code(201).send({ mensagem: 'Formação adicionada!', formacao: novaFormacao })
})

// PUT - atualizar formação por ID
fastify.put('/formacoes/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.formacoes.findIndex(f => f.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Formação não encontrada' })
  db.formacoes[index] = { ...db.formacoes[index], ...req.body }
  salvarDB(db)
  return { mensagem: 'Formação atualizada!', formacao: db.formacoes[index] }
})

// DELETE - remover formação por ID
fastify.delete('/formacoes/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.formacoes.findIndex(f => f.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Formação não encontrada' })
  const removida = db.formacoes.splice(index, 1)
  salvarDB(db)
  return { mensagem: 'Formação removida!', formacao: removida[0] }
})


// ==================== EXPERIÊNCIAS ====================

// GET - buscar todas as experiências
fastify.get('/experiencias', async (req, reply) => {
  const db = lerDB()
  return db.experiencias
})

// GET - buscar experiência por ID
fastify.get('/experiencias/:id', async (req, reply) => {
  const db = lerDB()
  const exp = db.experiencias.find(e => e.id === parseInt(req.params.id))
  if (!exp) return reply.code(404).send({ erro: 'Experiência não encontrada' })
  return exp
})

// POST - adicionar nova experiência
fastify.post('/experiencias', async (req, reply) => {
  const db = lerDB()
  const novaExp = {
    id: novoId(db.experiencias),
    cargo: req.body.cargo,
    empresa: req.body.empresa,
    periodo: req.body.periodo,
    descricao: req.body.descricao
  }
  db.experiencias.push(novaExp)
  salvarDB(db)
  return reply.code(201).send({ mensagem: 'Experiência adicionada!', experiencia: novaExp })
})

// PUT - atualizar experiência por ID
fastify.put('/experiencias/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.experiencias.findIndex(e => e.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Experiência não encontrada' })
  db.experiencias[index] = { ...db.experiencias[index], ...req.body }
  salvarDB(db)
  return { mensagem: 'Experiência atualizada!', experiencia: db.experiencias[index] }
})

// DELETE - remover experiência por ID
fastify.delete('/experiencias/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.experiencias.findIndex(e => e.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Experiência não encontrada' })
  const removida = db.experiencias.splice(index, 1)
  salvarDB(db)
  return { mensagem: 'Experiência removida!', experiencia: removida[0] }
})


// ==================== PROJETOS ====================

// GET - buscar todos os projetos
fastify.get('/projetos', async (req, reply) => {
  const db = lerDB()
  return db.projetos
})

// GET - buscar projeto por ID
fastify.get('/projetos/:id', async (req, reply) => {
  const db = lerDB()
  const projeto = db.projetos.find(p => p.id === parseInt(req.params.id))
  if (!projeto) return reply.code(404).send({ erro: 'Projeto não encontrado' })
  return projeto
})

// POST - adicionar novo projeto
fastify.post('/projetos', async (req, reply) => {
  const db = lerDB()
  const novoProjeto = {
    id: novoId(db.projetos),
    titulo: req.body.titulo,
    descricao: req.body.descricao,
    tecnologias: req.body.tecnologias,
    link: req.body.link,
    categoria: req.body.categoria
  }
  db.projetos.push(novoProjeto)
  salvarDB(db)
  return reply.code(201).send({ mensagem: 'Projeto adicionado!', projeto: novoProjeto })
})

// PUT - atualizar projeto por ID
fastify.put('/projetos/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.projetos.findIndex(p => p.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Projeto não encontrado' })
  db.projetos[index] = { ...db.projetos[index], ...req.body }
  salvarDB(db)
  return { mensagem: 'Projeto atualizado!', projeto: db.projetos[index] }
})

// DELETE - remover projeto por ID
fastify.delete('/projetos/:id', async (req, reply) => {
  const db = lerDB()
  const index = db.projetos.findIndex(p => p.id === parseInt(req.params.id))
  if (index === -1) return reply.code(404).send({ erro: 'Projeto não encontrado' })
  const removido = db.projetos.splice(index, 1)
  salvarDB(db)
  return { mensagem: 'Projeto removido!', projeto: removido[0] }
})


// Iniciar servidor na porta 3000
fastify.listen({ port: 3000 }, (err) => {
  if (err) {
    console.error(err)
    process.exit(1)
  }
  console.log('Servidor rodando em http://localhost:3000')
})