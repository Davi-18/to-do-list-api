# iTask

## Resumo do projeto
O projeto implementa uma api que gerencia uma to do list. A api recebe requisições http para poder criar, deletar e atulizar tarefas, além de permitir a visualização de tarefas específicas ou todas as tarefas, podendo ser filtradas por estado caso necessário.

## Guia da API
Para a criação ou a atualização de objetos, alguma das propriedades podem ser omitidas, sendo explicadas a relação abiaxo no na explicação de cada método, além disso o objeto tarefa se configura da seguinte forma, em ambos id e createdAt são gerados automaticamente:
```
{
    id:number;
    name:string;
    description:string;
    isCompleted:boolean;
    createdAt:string
}
```

**Get /tarefas** 
Retorna todas as tarefas criadas, aceita query ?isCompleted=true|false para filtrar pelo estado da tarefa, não recebe corpo.

**Get /tarefas/:id**
Retorna a tarefa com id especificado, caso não exista tarefa com tal id retorna 404 com json de erro

**Post /tarefas**
Cria uma tarefas com os dados enviados no corpo da requisição, consegue criar sem descrição, mas não sem os outros. Exemplo de body:
```
{
"name":"Titulo",
"description":"",
"isCompleted":false
}
```
**Delete /tarefas/:id**
Deleta a tarefa de id especificado, em caso de sucesso não Retorna corpo, em erro retorna 404 de status com mensagem.

**Put /tarefas/:id**
Atualiza a tarefa com tal id usando as informações enviadas no body, consegue atualizar enviando somente as propriedades novas e mantendo as antigas. Exemplo 
```
{
"description":"nova descrição",
"isCompleted":true
}
```

## Aspectos Técnicos
O projeta implementa uma api REST usando node js + express, sendo utilizado para melhor organização do código a arquitetura MVC separando src em routes, controllers, services e models, permitindo assim maior escalabilidade.

Os testes foram realizados usando o Insomnia, configurando testes que verificam o status de cada request além de se os post realmente criaram tarefas e que os testes que devem falhar não realizaram alterações nos dados. Posteriorimente foi portado os testes para o postman, estando os dois arquivos para teste na pasta TestCollection

Para armazenar os dados das tarefas é utilizado um banco de dados mysql, gerenciado pelo prisma, mantendo maior segurança e facilidade no desenvolvimento, sendo assim em cada request recebido a api faz a chamada de uma instancia do prisma para realizar o CRUD no banco.
