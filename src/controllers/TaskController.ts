import { TaskService } from "../services/TaskService.js";
import type { CreateTaskData } from "../models/Task.js";
import type { Request, Response } from "express";
import { error } from "node:console";
import { httpError } from "../errors/httpError.js";

class TaskController {
    taskService: TaskService;

    constructor() {
        this.taskService = new TaskService();
    }

    create = async (req: Request, res: Response) => {
        try {
            const createData: CreateTaskData = req.body;
            //Chama o service e guarda o retorno
            const taskCreated = await this.taskService.create(createData);
            //retorna a task com codigo 201 created
            return res.status(201).json(taskCreated);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            await this.taskService.delete(taskId);

            return res.sendStatus(204);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    getAll = async (req: Request, res: Response) => {
        try {
            const filter = req.query.isCompleted as string;

            const taskList = await this.taskService.getAll(filter);

            return res.status(200).json(taskList);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    getById = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            const task = await this.taskService.getById(taskId);

            return res.status(200).json(task);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            const updateData = req.body;
            const updatedTask = await this.taskService.update(
                taskId,
                updateData,
            );

            return res.status(200).json(updatedTask);
        } catch (e) {
            if (e instanceof httpError) {
                return res.status(e.statusCode).json({ erro: e.message });
            } else {
                let error = e as Error;
                return res.status(500).json({ erro: error.message });
            }
        }
    };
}

export { TaskController };
