# Sistema web de confirmação de participação em evento

## Descrição do sistema

Este projeto foi desenvolvido como atividade de recuperação da disciplina de programação II.

A aplicação permite que convidados de um evento pesquisem seus nomes na lista, confirmem presença e informem a quantidade de acompanhantes.

Os dados são armazenados em um arquivo JSON, sem utilização de banco de dados. O sistema também exibe estatísticas automáticas sobre convidados confirmados, ausentes e quantidade total de acompanhantes.

A comunicação entre front-end e back-end acontece de forma assíncrona utilizando fetch, permitindo atualização dinâmica da página sem recarregamento.

## Tecnologias utilizadas

### Front-end

- HTML
- CSS
- JavaScript

### Back-end

- Node.js
- Express

### Armazenamento

- JSON

## Instruções de execução

### Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

### Instalar dependências

```bash
npm install
```

### Executar o servidor

```bash
node backend/server.js
```

### Abrir a aplicação

Abrir o arquivo:

```bash
frontend/index.html
```

## Estrutura do projeto

```bash
prog2.tri1.rec/
│
├── frontend/
│   ├── index.html
│   ├── style.css
│   └── script.js
│
├── backend/
│   ├── server.js
│   ├── routes/
│   │   └── convidadosRoutes.js
│   ├── controllers/
│   │   └── convidadosController.js
│   ├── services/
│   │   └── convidadosService.js
│   └── models/
│       └── Convidado.js
│
├── imagens/
├── dados.json
├── package.json
├── README.md
└── .gitignore
```

## Explicação da estrutura

### frontend

Contém a interface visual da aplicação, incluindo estrutura da página, estilização e interações com JavaScript.

### backend

Responsável pelo servidor da aplicação e processamento das requisições enviadas pelo front-end.

### routes

Define as rotas utilizadas pela API.

### controllers

Recebe as requisições e controla as respostas enviadas pelo sistema.

### services

Contém a lógica principal da aplicação, incluindo leitura e escrita do arquivo JSON.

### models

Define as classes utilizadas no projeto.

### dados.json

Arquivo responsável pelo armazenamento permanente das informações dos convidados.

## Prints da aplicação

### Tela inicial

![Tela inicial](imagens/tela.png)

### Pesquisa parcial de convidados

O sistema permite pesquisar nomes mesmo sem digitar o nome completo.

![Busca de convidados](imagens/nomes-busca.png)
