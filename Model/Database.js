const { type } = require("node:os");
const Sequelize = require("sequelize");

const conn = new Sequelize('produtoscrudsozinho', 'root', 'root', {
    host: 'localhost',
    dialect: 'mysql'
});

module.exports = conn;
