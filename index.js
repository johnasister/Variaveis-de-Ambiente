require("dotenv").config() //Serve para o programa conseguir visualizar as variaveis

const express = require("express")
const cors = require("cors")

const app = express()
app.use(cors())

const PORT = process.env.PORT || 3000

app.get('/', (req, res)=>{
    res.send("Servidor rodando localmente")
})

app.get('/info', (req, res)=>{
    res.json ({
        escola:     process.env.ESCOLA,
        curso:      process.env.CURSO,
        professor:  process.env.PROFESSOR,
        ambiente:   process.env.AMBIENTE
    })
})

app.get('/alunos', (req, res)=>{
    res.json(
        [
            {nome: "João",},
            {nome: "Maria"},
            {nome: "Pedro"}
        ]
    )
})


app.listen(PORT, ()=>{ //Parte responsavel por "rodar" o servidor
    console.group(`Rodando em http://localhost:${PORT}`)
})
