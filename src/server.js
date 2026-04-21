import express from "express";
import dotenv from "dotenv";

import conectarDB from "./config/db.js";

import productoRoutes from "./routes/productoRoutes.js";

dotenv.config();

const app=express();

conectarDB();

app.use(express.json());

app.use("/api/productos",productoRoutes);

const PORT=process.env.PORT || 3000;

app.listen(PORT,()=>{

console.log(`Servidor en http://localhost:${PORT}`);

});
