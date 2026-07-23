import { Router } from "express";
import { TaskController } from "../controllers/TaskController.js";

const taskRoutes =Router();
const taskController= new TaskController();

//conecta os endpoints e metodos à respectiva função no controller

taskRoutes.post("/",taskController.createTask);

taskRoutes.get("/",taskController.getTasksList);

taskRoutes.get("/:id",taskController.getTaskById);

taskRoutes.delete("/:id", taskController.deleteTask);

taskRoutes.put("/:id",taskController.updateTask);

export {taskRoutes}