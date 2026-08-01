export class httpError extends Error{
    statusCode:number;
    message: string;

    constructor(message:string,statusCode:number){
        super(message);
        this.message=message;
        this.statusCode=statusCode
        //remove o construtor da stack de erro
        Error.captureStackTrace(this, this.constructor);
    }
}
