import type { Task, CreateTaskData } from "../models/Task.js";
import { prisma } from "../config/prismaClient.js";
import type { PrismaClient } from "../../generated/prisma/client.js";
import { PrismaClientKnownRequestError } from "@prisma/client/runtime/client";
import { httpError } from "../errors/httpError.js";

class TaskService {
    prisma: PrismaClient;

    constructor() {
        this.prisma = prisma;
    }

    async create({ name, description, isCompleted }: CreateTaskData) {
        //Verifica se foi passado um nome e um estado para a task (descrição torna-se opcional)
        if (name && isCompleted !== undefined) {
            //usa ternario para mesmo se usuario não enviar o campo descrição, inicia-lo como ""
            const auxDescription = description === undefined ? "" : description;

            const newTaskData: CreateTaskData = {
                name,
                description: auxDescription,
                isCompleted,
            };
            const createdTask = await this.prisma.task.create({
                data: newTaskData,
            });

            return createdTask;
        } else {
            throw new httpError("Obrigatorio fornecer nome e estado da tarefa!",400);
        }
    }

    async delete(id: number) {
        try {
            await prisma.task.delete({ where: { id } });
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(`Tarefa de id: ${id} não encontrada!`, 404);
            }
            throw error; // Outros erros são lançados diretamente
        }
    }

    async getAll(filter: string) {
        let taskList: Task[];
        //verifica o filtro para fazer a chamda do banco
        if (filter === "true") {
            taskList = await this.prisma.task.findMany({
                where: { isCompleted: true },
            });
        } else if (filter === "false") {
            taskList = await this.prisma.task.findMany({
                where: { isCompleted: false },
            });
        } else {
            taskList = await this.prisma.task.findMany();
        }
        return taskList;
    }
    async getById(id: number) {
        const task = await this.prisma.task.findUnique({ where: { id } });
        //se a task for nula retorna o erro
        if (task) {
            return task;
        } else {
            throw new httpError(`Tarefa de id: ${id} não encontrada!`, 404);
        }
    }

    async update(
        id: number,
        { name, description, isCompleted }: CreateTaskData,
    ) {
        try {
            const updatedTask = await this.prisma.task.update({
                where: { id },
                data: {
                    name,
                    description,
                    isCompleted,
                },
            });
            return updatedTask;
        } catch (e) {
            //catch gera um e que por padrão é unknow
            const error = e as Error;
            // Código P2025 = "Registro não encontrado para a operação"
            if (
                error instanceof PrismaClientKnownRequestError &&
                error.code === "P2025"
            ) {
                throw new httpError(`Tarefa de id: ${id} não encontrada!`, 404);
            }
            throw error; // Outros erros são lançados diretamente
        }
    }
}

export { TaskService };
