import mongoose from "mongoose";

async function conectaBancoDeDados() {
    mongoose.connect("mongodb+srv://projeto:projeto123@cluster0.nwawym6.mongodb.net/?appName=Cluster0");

    return mongoose.connection;
}

export default conectaBancoDeDados;