export interface Task{
    id:number;
    name:string;
    description:string;
    isCompleted:boolean;
    createdAt:Date;
}

export type CreateTaskData = Omit<Task,"id"|"createdAt">;