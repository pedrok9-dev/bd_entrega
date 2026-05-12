const Entrega = require('../models/Entrega')

const cadastrar = async (req, res)=>{
    const { codEntrega, carga, descCarga, peso, distancia, prioridade } = req.body

    let custo
    if(prioridade === 'normal'){
        custo = (peso * distancia * 0.05) + 50
    }else if(prioridade === 'rápida'){
        custo = (peso * distancia * 0.07) + 100
    }else if(prioridade === 'imediata'){
        custo = (peso * distancia * 0.12) + 200
    }else{
        return res.status(400).json({message: "categoria inválida"})
    }

    const valores = { codEntrega, carga, descCarga, peso, distancia, prioridade, custo}
    console.log(valores)

    try{
        await Entrega.create(valores)
        res.status(201).json({message: "dados da entrega cadastrado com sucesso"})
    }catch(err){
        console.error(err)
        res.status(500).json({message: 'erro ao cadastrar os dados da entrega'})
    }
}

const listar = async(req,res)=>{
    try{
        const entrega = await Entrega.findAll()
        res.status(201).json(entrega)
    }catch(err){
        res.status(500).json({message: 'não foi possível listar os dados da entrega'})
    }
}

const consultar = async(req,res)=>{
    const id = req.params.id
    console.log(id)
    try{
        const dado = await Entrega.findOne({where: {codEntrega: id}})
        if(!dado){
            res.status(404).json({message: 'entrega não encontrada'})
        }else{
            res.status(200).json(dado)
        }
    }catch(err){
        res.status(500).json({message: 'erro ao consultar os dados da entrega'})
        console.error('erro ao consultar a entrega')
    }
}

const apagar = async(req,res)=>{
    const id = req.params.id
    console.log(id)
    try{
        const dado = await Entrega.findOne({where: {codEntrega: id}})
        if(!dado){
            res.status(404).json({message: 'entrega não encontrada'})
        }else{
            await Entrega.destroy({where: {codEntrega: id}})
            res.status(200).json({message: 'entraga excluída com sucesso'})
        }
    }catch(err){
        res.status(500).json({message: 'erro ao excluir entrega'})
        console.error('erro ao excluir entrega', err)
    }
}

module.exports = { cadastrar, listar, consultar, apagar }