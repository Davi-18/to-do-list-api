import type { Task, CreateTaskData } from "../models/Task.js";

class TaskService {
    taskList: Task[];
    //Cria uma varíavel para gerar ids enquanto isso não é gerneciado pela database
    currentId: number;

    constructor() {
        this.taskList = [];
        this.currentId = 1;
    }

    addNewTask({ name, description, isCompleted }: CreateTaskData) {
        //Verifica se foi passado um nome e um estado para a task (descrição torna-se opcional)
        if (name && isCompleted !== undefined) {
            //usa ternario para mesmo se usuario não enviar o campo descrição, inicia-lo como ""
            const auxDescription = description === undefined ? "" : description;
            let date = new Date();
            const newTask: Task = {
                id: this.currentId,
                name,
                description: auxDescription,
                isCompleted,
                createdAt: date.toISOString(),
            };
            this.taskList.push(newTask);
            this.currentId++;
            return newTask;
        } else {
            throw new Error("Obrigatorio fornecer nome e estado da tarefa!");
        }
    }

    deleteTaskById(id: number) {
        const indexOfTask = this.taskList.findIndex((task) => task.id === id);
        //verifica se há tal id no array
        if (indexOfTask !== -1) {
            this.taskList.splice(indexOfTask, 1);
        } else {
            throw new Error(`Tarefa de id: ${id} não encontrada!`);
        }
    }
    getTasksList(filter: string) {
        //verifica o filtro, e retorna ela filtrada no valor, ou sem filtro
        let filteredList:Task[];
        if (filter==="true") {
            filteredList = this.taskList.filter(task=>task.isCompleted);

        } else if(filter==="false") {
            filteredList = this.taskList.filter(task=>!task.isCompleted)

        }else{
            filteredList=this.taskList
        }
        return filteredList;
    }
    getTaskById(id: number) {
        const indexOfTask = this.taskList.findIndex((task) => task.id === id);
        //verifica se há tal id no array
        if (indexOfTask !== -1) {
            return this.taskList[indexOfTask];
        } else {
            throw new Error(`Tarefa de id: ${id} não encontrada!`);
        }
    }

    updateTask(id: number, { name, description, isCompleted }: CreateTaskData) {
        const indexOfTask = this.taskList.findIndex((task) => task.id === id);
        //verifica se há tal id no array e se a tarefa não é nula (segurança TS)
        if (indexOfTask !== -1 && this.taskList[indexOfTask]) {
            const currentTask = this.taskList[indexOfTask];
            //Usa ternário para usar os valores recebidos se eles não forem nulos, caso sejam o original é mantido
            const newName = name ? name : currentTask?.name;
            const newDescription = description
                ? description
                : currentTask?.description;
            const newisCompleted =
                isCompleted !== undefined ? isCompleted : currentTask?.isCompleted;

            const updatedTask: Task = {
                id: currentTask.id,
                name: newName,
                description: newDescription,
                isCompleted: newisCompleted,
                createdAt: currentTask.createdAt,
            };
            this.taskList[indexOfTask] = updatedTask;
            return updatedTask;
        } else {
            throw new Error(`Tarefa de id: ${id} não encontrada!`);
        }
    }
}

export { TaskService };
