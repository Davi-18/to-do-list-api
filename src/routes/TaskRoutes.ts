import { Router } from "express";
import { TaskController } from "../controllers/TaskController.js";

const taskRoutes =Router();
const taskController= new TaskController();

//conecta os endpoints e metodos à respectiva função no controller

taskRoutes.post("/",taskController.create);

taskRoutes.get("/",taskController.getAll);

taskRoutes.get("/:id",taskController.getById);

taskRoutes.delete("/:id", taskController.delete);

taskRoutes.put("/:id",taskController.update);

export {taskRoutes}