export interface Task{
    id:number;
    name:string;
    description:string;
    isDone:boolean;
    createdAt:string
}

export type CreateTaskData = Omit<Task,"id"|"createdAt">;