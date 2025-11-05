import express from "express";
import conectaBancoDeDados from "./config/db-connect.js";
import tarefasRoutes from "./routes/tarefasRoutes.js";
import cors from "cors";

const app = express();
app.use(cors());
app.use(express.json());


const conexao = await conectaBancoDeDados();

conexao.on("error", (erro) => {
  console.error("Erro ao se conectar com banco de dados!", erro);
});

conexao.once("open", () => {
  console.log("Conexão com banco de dados feita com sucesso!");
});


app.use('/tarefas', tarefasRoutes);
export default app;
