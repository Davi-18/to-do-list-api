import express from "express";
import { taskRoutes } from "./routes/TaskRoutes.js";

const app = express();
const port = 3333;

app.use(express.json()); // O "Tradutor de JSON"

//Usa as rotas definidas no arquivo
app.use("/tarefas", taskRoutes);

//Inicia a aplicação e loga a porta no console
app.listen(port, () => {
    console.log(`servidor: https://localhost:${port}`);
});
