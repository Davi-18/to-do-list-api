import { Router } from "express";
import { TaskController } from "../controllers/TaskController.js";

const taskRoutes =Router();
const taskController= new TaskController();

export {taskRoutes}