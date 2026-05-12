const { DataTypes} = require('sequelize')

const db = require('../db/conn')

const Entrega = db.define('entrega',{
    codEntrega: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    carga: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    descCarga: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    peso: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    distancia: {
        type: DataTypes.INTEGER,
        allowNull: false
    },
    prioridade: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    custo: {
        type: DataTypes.STRING(100),
        allowNull: false
    }
},{
    timestamps: false
})

module.exports = Entrega