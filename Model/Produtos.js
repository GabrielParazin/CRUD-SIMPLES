const conn = require("./Database")
const Sequelize = require("sequelize")

const tab_produtos1 = conn.define('tab_produtos',{
    nome:{
        type: Sequelize.STRING,
        allowNull: false
    }, preco:{
        type: Sequelize.FLOAT,
        allowNull: false
    }
})

tab_produtos1.sync({force: false});

module.exports = tab_produtos1;
