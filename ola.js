const express = require("express")
const router = express.Router() //uma função vai no express buscar a 'função' de rota

const app = express()
const porta = 3333

//uma função para fazer uma requisição e resposta. a resposta irá aparcer no navegador
function mostraOla(request, response) { 
    response.send("Olá, mundo!")
}

function mostraPorta () {
    console.log("Sevidor criado e rodando na porta ", porta)
}

//aqui vai chamar o servidor para mostrar a mensagem citada na função acima ->mostraOla
app.use(router.get('/ola', mostraOla))
app.listen(porta, mostraPorta)