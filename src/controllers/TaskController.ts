import { TaskService } from "../services/TaskService.js";
import type { CreateTaskData } from "../models/Task.js";
import type { Request, Response } from "express";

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
            //Garante e como um erro para poder receber sua mensagem sem problemas de tipo unknow
            const error = e as Error;
            return res.status(400).json({ erro: error.message });
        }
    };

    delete = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            await this.taskService.delete(taskId);

            return res.sendStatus(204);
        } catch (e) {
            //Garante e como um erro para poder receber sua mensagem sem problemas de tipo unknow
            const error = e as Error;
            return res.status(404).json({ erro: error.message });
        }
    };

    getAll = async (req: Request, res: Response) => {
        const filter= req.query.isCompleted as string;
        
        
        const taskList = await this.taskService.getAll(filter);

        return res.status(200).json(taskList);
    };

    getById = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            const task = await this.taskService.getById(taskId);

            return res.status(200).json(task);
        } catch (e) {
            //Garante e como um erro para poder receber sua mensagem sem problemas de tipo unknow
            const error = e as Error;
            return res.status(404).json({ erro: error.message });
        }
    };

    update = async (req: Request, res: Response) => {
        try {
            const taskId = Number(req.params.id);
            const updateData = req.body;
            const updatedTask = await this.taskService.update(taskId, updateData);

            return res.status(200).json(updatedTask);
        } catch (e) {
            //Garante e como um erro para poder receber sua mensagem sem problemas de tipo unknow
            const error = e as Error;
            return res.status(404).json({ erro: error.message });
        }
    };
}

export { TaskController };
