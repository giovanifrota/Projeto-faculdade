import mongoose from "mongoose"

const tarefasSchema = new mongoose.Schema({
    id:{type: mongoose.Schema.Types.ObjectId},
    nomeProjeto:{type:String, required:true},
    responsavel:{type:String, required:true},
    prazoEntrega:{type:Date},
    status:{type:String, enum:['Pendente', 'Em andamento', 'Concluido'], default: 'Pendente'}
    });

    const Tarefa = mongoose.model('projeto', tarefasSchema);

    export default Tarefa;