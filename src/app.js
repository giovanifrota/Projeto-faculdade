import express from "express";
import conectaBancoDeDados from "./config/db-connect.js";

const app = express();
app.use(express.json());
const conexao = await conectaBancoDeDados();

conexao.on("erro", (erro) => {
    console.error("Erro ao se conectar com banco de dados!", erro);
});

conexao.once("open", () => {
    console.log("Conexão com banco de dados feita com sucesso!");
});

const testeCrud = [
    {
        id:1,
        nome:"teste"
    },
    {
        id:2,
        nome:"Mais um teste"
    }
]

function buscarTesteId(id){
    return testeCrud.findIndex(teste => {
        return teste.id === Number(id);
    })
};

app.get("/", (req, res) => {
    res.status(200).send(testeCrud);
});

app.post("/", (req, res) => {
    testeCrud.push(req.body);

    res.status(201).send("Teste Criado");
});

app.put("/:id", (req, res) => {
    const index = buscarTesteId(req.params.id);
     testeCrud[index].nome = req.body.nome;

    res.status(200).send("Teste atualizado");
});

app.delete("/:id", (req, res) => {
    const index = buscarTesteId(req.params.id);
    testeCrud.splice(index, 1);

    res.status(200).send("Teste deletado");
});

export default app;


//
//projeto USERNAME
//projeto123 PASSWORD
