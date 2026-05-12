const express = require('express')
const app = express()
const cors = require('cors')

const conn = require('./db/conn')
const entregaController = require('./controller/entrega.controller')
const hostname = 'localhost'
const PORT = 3000
//-----middleware--------
app.use(express.urlencoded({extended: true}))
app.use(express.json())
app.use(cors())
//--------rotas--------
app.post('/entrega',entregaController.cadastrar)
app.get('/entregas',entregaController.listar)
app.get('/entrega/:id',entregaController.consultar)
app.delete('/entrega/:id',entregaController.apagar)

app.get('/',(req,res)=>{
    res.status(200).json({message: 'aplicação rodando'})
})
//-------server---------
conn.sync()
.then(()=>{
    app.listen(PORT, hostname, ()=>{
        console.log(`servidor rodando em http://${hostname}:${PORT}` )
    })
})
.catch((err)=>{
    console.error('erro de conexão com o banco de dados')
})