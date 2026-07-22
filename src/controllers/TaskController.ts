import { TaskService } from "../services/TaskService.js";

class TaskController{
    taskService:TaskService;

    constructor(){
        this.taskService= new TaskService();
    }
    
}

export {TaskController};