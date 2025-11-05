import express from "express";
import Tarefa from "../models/modeloBanco.js";

const router = express.Router();


router.get("/", async (req, res) => {
  try {
    const tarefas = await Tarefa.find();
    res.status(200).json(tarefas);
  } catch (erro) {
    res.status(500).json({ message: "Erro ao buscar tarefas", erro });
  }
});


router.post("/", async (req, res) => {
  try {
    const novaTarefa = await Tarefa.create(req.body);
    res.status(201).json(novaTarefa);
  } catch (erro) {
    res.status(400).json({ message: "Erro ao criar tarefa", erro });
  }
});


router.put("/:id", async (req, res) => {
  try {
    await Tarefa.findByIdAndUpdate(req.params.id, req.body);
    res.status(200).json({ message: "Tarefa atualizada com sucesso!" });
  } catch (erro) {
    res.status(400).json({ message: "Erro ao atualizar tarefa", erro });
  }
});


router.delete("/:id", async (req, res) => {
  try {
    await Tarefa.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: "Tarefa deletada com sucesso!" });
  } catch (erro) {
    res.status(400).json({ message: "Erro ao deletar tarefa", erro });
  }
});

export default router;
