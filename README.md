# CRUD de Motos

Aplicação web de CRUD (Create, Read, Update, Delete) para cadastro de motos, feita com TypeScript, HTML e CSS no padrão MVC, consumindo uma API REST local.

## Funcionalidades

| Método | Descrição |
| :----: | :--------:|
| CREATE | Cadastra uma nova motocicleta |
| READ   | Lista todas as motos em uma tabela |
| UPDATE | Edita uma motocicleta existente; a tabela e a API são atualizadas sem recarregar a página |
| DELETE | Remove uma motocicleta |

## Tecnologias

- TypeScript
- HTML5 e CSS3
- Fetch API
- API REST em Node.js/Express (http://localhost:3000)
  
## Estrutura do projeto

O front segue o padrão MVC:

```
src/<br>
├── controllers/ <br   # MotorcycleController: liga a view ao service
├── service/ <br>      # MotorcycleService: requisições à API (GET, POST, PUT, DELETE)
├── views/    <br>     # MotorcycleView: manipula o DOM e renderiza a tabela
├── templates/ <br>
│   └── home/ <br>
│       └── home.html <br>
└── ...            # arquivo de entrada que inicia o controller
```

## Como rodar

1. Subir a API

A API fica em um repositório/pasta separada.
```
bash
```
```
cd express-backend
```
```
npm install
```
```
npm start
```

Ela deve ficar disponível em http://localhost:3000/motorcycles.

2. Rodar o front
```
bash
```

# Instalar as dependências
```
npm install
```

# Compilar o TypeScript
```
npx tsc
```

Depois, sirva a pasta do projeto com um servidor local (por exemplo, a extensão Live Server do VS Code) e abra:

http://127.0.0.1:8081/src/templates/home/home.html

## Endpoints da API


| Método | Rota | Descrição |
| :----: | :--: | :-------: |
| GET | `/motorcycles` | Lista todas as motos |
| POST | `/motorcycles` | Cadastra uma nova motocicleta |
| PUT | `/motorcycles/:id` | Lista uma motocicleta |
| DELETE | `/motorcycles/:id` | Remove uma motocicleta pelo `id` |


## Exemplo de objeto

```
json
{
  "id": 1,
  "brand": "Yamaha",
  "model": "XJ6",
  "cc": 600,
  "description": "Exemplo"
}
```

## Como funciona o Update

1. Ao clicar em Editar na tabela, a view guarda o id da moto e preenche o formulário de Update.
2. Ao enviar o formulário, o controller chama o service, que faz um PUT em /motorcycles/:id.
3. Quando a API responde, o controller busca a lista de novo (GET) e a view redesenha a tabela com os dados atualizados.

![Tela Read](./Imagens/tela-read.png)

![Tela Update](./Imagens/tela-update.png)


Autora

Milene Geraldo Leonardo 

https://github.com/MileneGeraldo98
