const express = require("express");
const conn = require("./Model/Database");
const app = express();
const Produtos = require("./Model/Produtos");
const Sequelize = require("sequelize");

app.set('view engine', 'ejs');

app.use(express.json());
app.use(express.urlencoded ({extended: true}));

app.listen(1010, () => {
    console.log("Servidor rodando");
});

conn.authenticate().then(() => {console.log("Banco rodando")}).catch((erro) => {console.log(erro)});


app.get("/", function(req, res){
    /*Produtos.findAll().then(() => {*/
        res.render("home");
    /*})*/
});

app.post("/", (req, res) => {
    res.render("home");
});

app.post("/produtos", function(req, res){
    var produto = req.body.nome;
    var preco = req.body.preco;
    Produtos.create({
        nome: produto,
        preco: preco
    }).then(() => {
        res.redirect("/");
    })
});

app.get("/produtos/lista", (req, res) => {
    Produtos.findAll().then((produtos) => {
        res.render("produtos", {produtos: produtos})
    })
});

app.get("/produtos/editar/:id", (req, res) => {
    var id = req.params.id;
    Produtos.findOne({
        where:{
            id: id
        }
    }).then((produtos) => {
        res.render("editar", {produtos: produtos});
    })
});

app.post("/produtos/editar/:id", (req,res) => {
    var id = req.params.id;
    var produto = req.body.nome;
    var preco = req.body.preco;
    Produtos.update({nome: produto, preco: preco},{
            where:{
                id:id
            }
        }).then(() => {
            res.redirect("/produtos/lista");
        })
})

app.get("/produtos/delete/:id", (req,res) => {
    var id = req.params.id;
    Produtos.destroy({
        where:{
            id: id
        }
    }).then(() => {
        res.redirect("/produtos/lista");
    })
});