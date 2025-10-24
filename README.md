<<<<<<< HEAD
# Bing Rewards Executor API

API REST para executar pesquisas e ganhar pontos do Microsoft Rewards.

## Funcionalidades
- Login no Microsoft Bing
- Pesquisa na barra de pesquisa
- Pesquisa de itens aleatórios
- Consulta de pontuação do usuário

## Estrutura do Projeto
- `src/models`: Modelos de dados
- `src/services`: Serviços e banco de dados em memória
- `src/controllers`: Lógica dos endpoints
- `src/routes`: Rotas da API
- `src/middleware`: Middleware de autenticação JWT
- `resources`: Documentação Swagger

## Autenticação
A autenticação é feita via JWT. Para acessar as rotas de pesquisa e pontuação, inclua o token no header `Authorization`:
```
Authorization: Bearer <token>
```

## Endpoints
Consulte a documentação Swagger em `/swagger` para detalhes dos endpoints, modelos de resposta e códigos de erro.

## Como executar
1. Instale as dependências:
   ```
npm install express body-parser jsonwebtoken swagger-ui-express
```
2. Inicie o servidor:
   ```
npm start
```

O servidor estará disponível em `http://localhost:3000`.

## Documentação Swagger
Acesse `/swagger` para visualizar e testar os endpoints da API.
=======
# Explorando-Aula-do-Desafio
O objetivo era realizar uma exploração além dos exemplos aprendidos em aula: criar uma aplicação em API, criar uma documentanção em  swegger para testar e uma aplicação de frontend . 
>>>>>>> 174d6e7a18df29bd4e6ea967895f4309273d5f8b
